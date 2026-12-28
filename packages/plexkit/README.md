# @saeris/plexkit

A type-safe client for Plex Media Server and plex.tv, for Node.js and the browser.

```bash
yarn add @saeris/plexkit valibot
```

## Reading music from a server

```ts
import {
  authUrl,
  createPin,
  findConnection,
  getHomeUsers,
  getPin,
  getResourcesAs,
  getSections,
  getTracks,
  isServer,
  openPart,
  plex,
  signOut
} from "@saeris/plexkit";

// 1. Say which app this is. Make the identifier up once, and keep it.
plex.setClient({ identifier: installationId, product: `My App` });

// 2. Send someone to Plex to sign in, and ask once a second whether they have.
const pin = await createPin({});
window.open(authUrl(pin));
const { authToken } = await getPin({ id: pin.id });
if (authToken) plex.setToken(authToken);

// 3. Find a server as a managed user. Your app would let someone pick which one.
const { users } = await getHomeUsers();
const managed = users.find(({ restricted }) => restricted);
if (!managed) throw new Error(`Add a managed user in Plex first`);
const resources = await getResourcesAs({ uuid: managed.uuid });
const [server] = resources.filter(isServer);
plex.setServer(await findConnection(server));

// 4. The account's token isn't needed any more.
await signOut();

// 5. List songs, and read one.
const sections = await getSections();
const music = sections.MediaContainer.Directory?.find(
  ({ type }) => type === `artist`
);
if (!music) throw new Error(`There's no music on this server`);
const songs = await getTracks({
  sectionId: music.key,
  page: { start: 0, size: 100 }
});
const key = songs.MediaContainer.Metadata?.[0]?.Media?.[0]?.Part?.[0]?.key;
const file = key ? await openPart({ key }) : null;
```

Every function takes `{ signal, session }` last. Without a `session` it uses `plex`, which there's one of. Make your own with `new PlexSession()` where several people share a process, as on a server.

A request that Plex refuses throws a `PlexApiError` with its `status`. Answers aren't checked against their types unless you ask for it: `toValidated(getTracks, getTracksSchema, tracksSchema)`.

## Keeping tokens safe

**A Plex token has no scopes.** There's none that can only read. Whoever has one can do all that its account can, and for the owner of a server that includes deleting files. In a browser, any script that runs in your page can get at what your page can get at. So make sure that there's not much to get:

1. **Don't keep the owner's token.** plex.tv answers with the account's own token as the `accessToken` of a server that they own (seen on 2026-12-27). Keeping "only the server's token" is no protection then.
2. **Use a managed user.** It's free to add one to a Plex Home, and to only let it see some libraries. A managed user isn't the admin of the server, so it's the server that says no, whatever your app does. `getResourcesAs` gets you their tokens for a server, and never hands out the one in between.
3. **Check** with `isAdmin` before you keep a token, and don't if it says yes.
4. **Sign out** the owner with `signOut` once you've found the server. The managed user's token goes on working.
5. In the browser, set a content security policy that only lets your own scripts run, and don't load any from others.

plexkit does its part: a token is only ever sent to the host that it's for, a path that leads elsewhere is refused, redirects aren't followed, addresses without HTTPS aren't tried unless you ask for it, and no error has a token or a query in it.

On a server of version 1.43.6, a managed user was refused the settings of a library, the server's account, the addresses of other servers, and saving the server's settings. Their token for the server was refused by plex.tv. They could read the server's settings, though, and Plex's docs don't rule out that they can change things of their own, such as ratings and playlists. To see for yourself, clone this repository and run `yarn access-check`.

## What's in it

Everything in Plex's description of the media server's API, other than four operations that couldn't be used safely or at all from here. [`docs/coverage.md`](https://github.com/Saeris/plexkit/blob/main/docs/coverage.md) lists each one, with the function for it. Most were written from Plex's docs, and haven't been tried on a real server. If one doesn't answer as its type says, please open an issue.

| For plex.tv |                                             |
| ----------- | ------------------------------------------- |
| Account     | `createPin`, `getPin`, `authUrl`, `signOut` |
| Home        | `getHomeUsers`, `getResourcesAs`            |
| Resources   | `getResources`, `isServer`                  |

| For a media server |                                                                                                                              |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Server             | Finding a connection, `isAdmin`, what it can do, its account, and its preferences, log, updates and butler tasks             |
| Library            | Sections and what's in them, filters and sorts, tags, people, and scanning                                                   |
| Metadata           | One item: what's related to it, editing and matching it, its pictures, markers and subtitles, and the agents that look it up |
| Music              | `getArtists`, `getAlbums`, `getAlbumTracks`, `getTracks`, `getTrack`, with types for music only                              |
| Lists              | Collections, playlists, play queues, and the hubs of a home screen                                                           |
| Search             | `search`, `searchByVoice`                                                                                                    |
| Files              | `openPart`, `openStream`, loudness, chapter images, converting while playing, and download queues                            |
| Playing            | Who's playing what, the history, reporting progress, ratings, and marking as played                                          |
| Live TV            | DVRs, tuners, the guide, sessions, and subscriptions                                                                         |
| Events             | `openEvents`, and the activities that a server is busy with                                                                  |

For anything else, `request(target, path, details, options)` sends any request in the same careful way. `signOut` and everything about the Home isn't documented by Plex, and could change.

### Good to know

- **Some of it can't be undone.** `deleteMetadata` deletes files from the disk, for one. What isn't easily put back has **Destructive** in its description, which your editor shows. The description also says what's only for the admin of the server.
- **`filters`** take a media query. What to compare with goes at the end of the field: `getSectionItems({ sectionId, filters: { "year>>": 2000, genre: [1, 2] } })` finds what's from after 2000 and in either genre.
- **Functions that begin with `open`** resolve to a `Response`, for a file or a stream. Read its body, or cancel it.
- **What a server goes on working on**, such as a new guide, resolves to the `uuid` of an activity, if there's one. Look for it with `getActivities`.

This project isn't made or endorsed by Plex. Plex has [terms of its own](https://www.plex.tv/about/privacy-legal/plex-terms-of-service/) for using its services.
