/** Finds out whether a managed user's token is a safe one to keep in a browser. It changes nothing, and the report has no names, addresses or tokens in it. */
import {
  authUrl,
  createPin,
  findConnection,
  getHomeUsers,
  getPin,
  getResources,
  getResourcesAs,
  getSections,
  getServerInfo,
  getTrack,
  getTracks,
  isServer,
  open,
  openPart,
  PlexApiError,
  PlexSession,
  signOut,
  type RequestTarget,
  type Resource
} from "../../packages/plexkit/src/index.js";

const find = <T extends HTMLElement>(id: string, kind: new () => T): T => {
  const element = document.querySelector(`#${id}`);
  if (!(element instanceof kind)) throw new Error(`There's no ${id}`);
  return element;
};

const button = find(`sign-in`, HTMLButtonElement);
const form = find(`pick`, HTMLFormElement);
const users = find(`user`, HTMLSelectElement);
const pin = find(`pin`, HTMLInputElement);
const settings = find(`settings`, HTMLInputElement);
const report = find(`report`, HTMLPreElement);
const copy = find(`copy`, HTMLButtonElement);

const lines: string[] = [];
const say = (line: string): void => {
  lines.push(line);
  report.textContent = lines.join(`\n`);
};

/** Plex answers with what went wrong, which has no names in it. Anything else might. */
const nameProblem = (error: unknown): string =>
  error instanceof PlexApiError
    ? `answered ${error.status}`
    : error instanceof Error
      ? error.name
      : `unknown`;

/** Runs one check, and goes on with the next even if it fails */
const check = async (
  what: string,
  attempt: () => Promise<string>
): Promise<void> => {
  try {
    say(`${what}: ${await attempt()}`);
  } catch (error) {
    say(`${what}: failed, ${nameProblem(error)}`);
  }
};

/** Whether something that's only for the admin is refused, which it should be */
const probe = async (
  session: PlexSession,
  target: RequestTarget,
  path: string,
  method: `GET` | `PUT` = `GET`
): Promise<string> => {
  try {
    const response = await open(target, path, { method }, { session });
    await response.body?.cancel();
    return `ALLOWED (${response.status})`;
  } catch (error) {
    if (!(error instanceof PlexApiError)) throw error;
    return error.status === 401 || error.status === 403
      ? `refused (${error.status})`
      : `NOT REFUSED (${error.status})`;
  }
};

const owner = new PlexSession({
  client: { identifier: crypto.randomUUID(), product: `plexkit access check` }
});
/** Only here to compare it, as the session doesn't hand it out */
let ownerToken = ``;

const waitForToken = async (id: number): Promise<string> => {
  const { authToken } = await getPin({ id }, { session: owner });
  if (authToken) return authToken;
  await new Promise((resolve) => {
    setTimeout(resolve, 1000);
  });
  return waitForToken(id);
};

const signIn = async (): Promise<void> => {
  // Has to be opened right away, or the browser takes it for an ad
  const popup = globalThis.open(``, `plex`, `width=600,height=760`);
  if (!popup) throw new Error(`The browser didn't let Plex's window open`);
  const created = await createPin({}, { session: owner });
  popup.location.href = authUrl(created, { session: owner });
  ownerToken = await waitForToken(created.id);
  popup.close();
  owner.setToken(ownerToken);
  const home = await getHomeUsers({ session: owner });
  const others = home.users.filter(({ admin }) => !admin);
  say(`Signed in. Others in the Home: ${others.length}`);
  if (others.length === 0) {
    say(`Add a managed user in Plex first, and then reload this page.`);
    return;
  }
  for (const { uuid, title, restricted } of others) {
    users.add(
      new Option(
        `${title ?? uuid}${restricted ? `` : ` (has an account)`}`,
        uuid
      )
    );
  }
  button.hidden = true;
  form.hidden = false;
};

const connect = async (resource: Resource): Promise<PlexSession> =>
  new PlexSession({
    client: owner.client,
    server: await findConnection(resource, { session: owner })
  });

const checkMusic = async (session: PlexSession): Promise<void> => {
  const { MediaContainer } = await getSections({ session });
  const sections = MediaContainer.Directory ?? [];
  const music = sections.filter(({ type }) => type === `artist`);
  say(`Libraries they see: ${sections.length}, with music: ${music.length}`);
  const first = music.at(0);
  if (!first) return;

  const page = await getTracks(
    { sectionId: first.key, page: { start: 0, size: 20 } },
    { session }
  );
  const tracks = page.MediaContainer.Metadata ?? [];
  say(
    `List songs: ${tracks.length} of ${page.MediaContainer.totalSize ?? `?`}`
  );

  const ratingKey = tracks.at(0)?.ratingKey;
  if (ratingKey === undefined) return;
  await check(`See one song`, async () => {
    const one = await getTrack({ ratingKey, checkFiles: true }, { session });
    return `${one.MediaContainer.Metadata?.length ?? 0}`;
  });
  for (const download of [false, true]) {
    // One after the other, as a server that's asked for both at once could refuse the second
    // oxlint-disable-next-line no-await-in-loop
    await check(`Read a file${download ? ` as a download` : ``}`, async () => {
      const keys = tracks.flatMap(({ Media = [] }) =>
        Media.flatMap(({ Part = [] }) => Part.map(({ key }) => key))
      );
      const answers = await Promise.all(
        keys.slice(0, 5).map(async (key) => {
          try {
            const response = await openPart(
              { key, download, range: { from: 0, to: 1023 } },
              { session }
            );
            return (await response.arrayBuffer()).byteLength > 0
              ? `yes`
              : `empty`;
          } catch (error) {
            return nameProblem(error);
          }
        })
      );
      return answers.join(`, `);
    });
  }
};

const run = async (): Promise<void> => {
  const uuid = users.value;
  const mine = (await getResources({}, { session: owner })).filter(isServer);
  // One line at a time, so that the report shows how far it got if Plex refuses one of these
  say(`Servers you see: ${mine.length}`);
  const theirs = (
    await getResourcesAs(
      { uuid, ...(pin.value ? { pin: pin.value } : {}) },
      { session: owner }
    )
  ).filter(isServer);
  const server = theirs.find(({ clientIdentifier }) =>
    mine.some((own) => own.owned && own.clientIdentifier === clientIdentifier)
  );
  const own = mine.find(
    ({ clientIdentifier }) => clientIdentifier === server?.clientIdentifier
  );
  say(`Servers they see: ${theirs.length}`);
  if (!server || !own) {
    say(`They can't see a server of yours, so there's nothing to check.`);
    return;
  }
  say(
    `Your server's token is your account's: ${own.accessToken === ownerToken ? `yes` : `no`}`
  );
  say(
    `Their token is another one than yours: ${server.accessToken === own.accessToken ? `NO` : `yes`}`
  );

  const session = await connect(server);
  say(`\nWhat they should be able to do`);
  await check(`Find the server`, async () => {
    const { MediaContainer } = await getServerInfo({ session });
    const deleting = MediaContainer.allowMediaDeletion ? `on` : `off`;
    return `version ${MediaContainer.version}, deleting files is turned ${deleting}`;
  });
  await checkMusic(session);

  say(`\nWhat they shouldn't`);
  const adminOnly = [
    `/:/prefs`,
    `/library/sections/prefs`,
    `/myplex/account`,
    `/security/resources?source=server%3A%2F%2Fnone`
  ];
  const asAdmin = await connect(own);
  for (const path of adminOnly) {
    const [name] = path.split(`?`);
    // oxlint-disable-next-line no-await-in-loop -- so that the report is in order
    await check(
      name,
      async () =>
        `${await probe(session, `server`, path)}, and yours is ${await probe(asAdmin, `server`, path)}`
    );
  }
  if (settings.checked) {
    await check(`Save the server's settings`, async () =>
      probe(session, `server`, `/:/prefs`, `PUT`)
    );
  }
  await check(`Their server token on plex.tv`, async () =>
    probe(
      new PlexSession({
        client: owner.client,
        token: server.accessToken ?? ``
      }),
      `account`,
      `/user`
    )
  );
  await check(`Their server token for the Home`, async () =>
    probe(
      new PlexSession({
        client: owner.client,
        token: server.accessToken ?? ``
      }),
      `account`,
      `/home/users`
    )
  );

  say(`\nOnce you've signed out`);
  await check(`Sign out`, async () => {
    await signOut({ session: owner });
    return `yes`;
  });
  await check(`They can still list the libraries`, async () =>
    probe(session, `server`, `/library/sections/all`)
  );
  say(`\nDone.`);
};

button.addEventListener(`click`, () => {
  button.disabled = true;
  void check(`Signing in`, async () => {
    await signIn();
    return `done`;
  });
});
form.addEventListener(`submit`, (event) => {
  event.preventDefault();
  form.hidden = true;
  void check(`Checking`, async () => {
    await run();
    copy.hidden = false;
    return `done`;
  });
});
copy.addEventListener(`click`, () => {
  void navigator.clipboard.writeText(lines.join(`\n`));
});
