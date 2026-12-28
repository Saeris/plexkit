<div align="center">

# 🎞️ plexkit

A type-safe client for [Plex Media Server][pms] and plex.tv, with [Valibot][valibot] schemas

</div>

---

This repository holds [`@saeris/plexkit`][package]: signing in, finding a server and the quickest way to it, listing what's on it, reading its files, and the rest of the server's API. It has no dependencies other than Valibot, and works in Node.js and in the browser. **Install and usage docs are in the [package README][package].**

## 🤝 Contributing

The project uses [Vite+][viteplus] and [Bumpy][bumpy] for releases. Start with [`docs/plan.md`][plan] and [`AGENTS.md`][agents]. [`docs/coverage.md`][coverage] says which of Plex's operations have a function.

```bash
vp install           # install dependencies
vp check --fix       # format + lint + typecheck (with autofixes)
vp test              # run Vitest
yarn access-check    # see what a managed user's token can do on your own server
yarn bumpy add       # create a bump file for your PR
```

This project isn't made or endorsed by Plex.

## 🥂 License

Released under the [MIT license][license] © [Drake Costa][personal-website]. Plex's own API description in `docs/openapi` is under the Apache License 2.0.

[pms]: https://developer.plex.tv/pms/
[valibot]: https://github.com/fabian-hiller/valibot
[package]: ./packages/plexkit/README.md
[viteplus]: https://viteplus.dev/
[bumpy]: https://bumpy.varlock.dev/
[plan]: ./docs/plan.md
[coverage]: ./docs/coverage.md
[agents]: ./AGENTS.md
[license]: ./LICENSE.md
[personal-website]: https://saeris.gg
