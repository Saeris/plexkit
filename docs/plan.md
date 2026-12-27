# plexkit: plan

Goal: a client library for Plex Media Server and the parts of plex.tv that go with it, at the same standard as discordkit and tmdbkit. It makes it easier to build type-safe apps on top of an API whose documentation has gaps. The first consumer is an app in the browser that reads music from someone's own server.

## Decisions (2026-12-27)

| Decision          | Choice                                                                                                                                | Why                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| The first version | Started over. The old one is the first commit.                                                                                        | It imported files that didn't exist, couldn't sign in, and called methods that Valibot schemas don't have. |
| Conventions       | As in discordkit and tmdbkit: one operation per file, `Fetcher`, `schema<T>()`, `toValidated`, a shared session that can be replaced. | The same author, the same readers.                                                                         |
| Tests             | Written by hand against `msw`, rather than with a package that makes up answers.                                                      | What matters here is which host gets which token. Made-up answers don't say anything about that.           |
| Two targets       | A request is for the `account` or for the `server`, and each has its own token.                                                       | A server would otherwise be sent a token for all of someone's account.                                     |
| Tokens            | Never in a URL, an error, or sent to another host. No redirects are followed.                                                         | A token has no scopes. See "Keeping tokens safe" in the package's README.                                  |
| Managed users     | `getResourcesAs` does the switch and the list in one, and keeps the token in between to itself.                                       | That token is for all of plex.tv, and may be able to switch back.                                          |
| Keys              | As Plex sends them (`MediaContainer`, `Metadata`, `ratingKey`), not converted.                                                        | Plex's docs and everyone's examples use them, and there's no single style to convert from.                 |
| Types of answers  | Only fields that are used, most of them optional. Valibot ignores the rest.                                                           | Servers of many versions are around, and the docs don't say which fields can be missing.                   |
| Signing in        | With a PIN and a token that stays valid, not with JWTs.                                                                               | Someone from Plex wrote on 2026-11-03 that media servers don't take JWTs yet.                              |

## What a real server said (2026-12-27)

`yarn access-check`, with the Guest of a Plex Home on a server of version 1.43.6:

- The `accessToken` of an owned server is the account's own token. The Guest's is another one.
- The Guest is refused (`403`) what's for the admin: a library's settings, the server's plex.tv account, the addresses of other servers, and saving the server's settings. They can read those settings (`GET /:/prefs`), which Plex's docs don't mark as being for the admin either.
- plex.tv refuses the Guest's server token (`401`).
- The token goes on working after the owner has signed out.
- Files can be read as a download, five at once. Without `download`, one of five came through, and the browser wasn't let near the other four answers. So ask for a download, and only try without if that's a `403`, one file at a time.
- A list of songs comes a page at a time, with the `totalSize` of a very large library. Nobody should list all of one.

Not known yet:

- What happens when the owner has downloads turned off.
- Whether the token of a server that someone else shared goes on working after signing out. It should, as the Guest's does.
- Whether `search`, `getArtists`, `getAlbums` and `getAlbumTracks` answer as their types say. They were written from Plex's docs and other projects.

## Status

- Done: session, requests, signing in and out, Home, finding a server, listing and searching music, reading files, the access check.
- Next: use it in the first app, and correct the types where a real server disagrees.
- Later, when something needs it: playlists, films and series, and handing out delegation tokens.
