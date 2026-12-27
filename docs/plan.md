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

## Not known yet

`yarn access-check` answers these on a real server. Put what it says here.

- Whether a managed user is refused everything that's for the admin, and `/:/prefs` above all, which Plex's docs don't mark as such.
- Whether a managed user can read files when the owner has downloads turned off.
- Whether a managed user's server token is good for anything on plex.tv.
- Whether it goes on working once the owner has signed out.
- Whether a server's answers fit the types. They were written from Plex's docs, and have only been checked against made-up answers.

## Status

- Done: session, requests, signing in and out, Home, finding a server, listing music, reading files, the access check.
- Next: run the access check, then record a few real answers (without anything personal) to check the types against.
- Later, when something needs it: albums and artists, playlists, search, films and series, and handing out delegation tokens.
