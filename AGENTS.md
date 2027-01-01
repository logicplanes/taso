# AGENTS.md

Taso is the UI library of Logicplanes: `@logicplanes/taso-tokens` in `packages/tokens`, `@logicplanes/taso` in `packages/ui`, and the site [taso-ui.com](https://taso-ui.com) in `apps/showcase`. These rules cover the whole repository. [`packages/AGENTS.md`](packages/AGENTS.md) holds what the library is and its design rules, [`apps/showcase/AGENTS.md`](apps/showcase/AGENTS.md) those of the site. [`packages/ui/AGENTS.md`](packages/ui/AGENTS.md) is for the apps that use the library and is shipped in the package.

## Setup

Node.js as in `.node-version`, and pnpm as in `package.json`.

```bash
pnpm install
pnpm dev
```

## Commands

| Command               | What it does                                                           |
| --------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`            | Builds the packages and serves the site at http://localhost:4321       |
| `pnpm build`          | Builds both packages, checks their size and builds the site            |
| `pnpm typecheck`      | Types of the packages, the site, its examples and its browser tests    |
| `pnpm lint`           | oxlint, and the library's own rules for tokens and class names         |
| `pnpm format`         | Prettier                                                               |
| `pnpm test`           | Unit tests with coverage, and the tests of the scripts                 |
| `pnpm e2e`            | Browser tests against the built site; run `pnpm build` first           |
| `pnpm knip`           | Files, exports and dependencies nobody uses                            |
| `pnpm release:check`  | Packs both packages and checks the tarballs                            |
| `pnpm site:deploy`    | Builds the site and puts it on taso-ui.com, with your Cloudflare login |
| `pnpm licenses:check` | The licences of what the packages depend on                            |

## Definition of done

1. The change belongs in the library: it passes the three questions in [`packages/AGENTS.md`](packages/AGENTS.md#what-gets-in).
2. A test fails without the change and passes with it.
3. `pnpm lint`, `pnpm format:check`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm knip` and the browser tests of what changed pass.
4. A changed component has its demo module, its `docs.ts` and its texts in English, German and Simplified Chinese up to date.
5. `CHANGELOG.md` has a line under **Unreleased** when somebody who uses the package notices the change.
6. You looked at it: the component's `/components/<slug>/states` page in light and dark, on a wide window and on a phone, in all three languages.

## Pull requests

Branch from `main` and keep one change to a pull request. The title is a sentence that says what is different for somebody who uses the library. The body follows the template.

### Pictures

A change people can see comes with pictures of before and after, light and dark.

## Rules

- **Versions.** All packages share one version. A change that breaks code that uses the library is a minor version while the major is 0, and stands under **Breaking** in the changelog with what to write instead.
- **Dependencies.** Exact versions, only with a licence `scripts/licenses.mjs` allows. A new one in `packages/ui` needs a reason: every app that uses the library loads it.
- **No to-do notes** in comments. Open an issue.
- **Nothing generated is edited by hand:** `packages/ui/ai`, `apps/showcase/src/generated`, `apps/showcase/lastmod.json`.
- **No real products, customers or people** in examples, tests and pictures. Everything belongs to Northwind.

## Releasing

1. `pnpm release <version>` sets the version everywhere and moves **Unreleased** in `CHANGELOG.md` under it. Merge that as a pull request.
2. Tag the merge commit `v<version>` and push the tag. The [Release](.github/workflows/release.yml) workflow checks it, publishes both packages to npm through trusted publishing, writes the release on GitHub from the changelog, and puts the site on taso-ui.com. The last step needs the variable `CLOUDFLARE_ACCOUNT_ID` and the secret `CLOUDFLARE_API_TOKEN`; without them, run `pnpm site:deploy` from the tag.
