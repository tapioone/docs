<div align=center>

<h1>tapio docs</h1>

</div>

This repository contains the documentation website code and Markdown source files for [developer.tapio.one](https://developer.tapio.one).

tapio is the digital ecosystem for the woodworking industry. It enables both small carpenters and industrial furniture productions to digitalize their production in a short period of time. It even allows third party developers to implement new solutions, based on the data of tapio-connected machines.

## Run Locally

Clone the project

```bash
git clone https://github.com/tapioone/docs.git
```

Go to the project directory

```bash
cd docs
```

Install Node.js and enable the pinned pnpm version with Corepack

```bash
nvm install
npm install --global corepack@latest
corepack enable
pnpm install
```

Start the server

```bash
pnpm start
```

## Test the production build

```bash
pnpm exec playwright install chromium --only-shell
pnpm run build
pnpm test
```

Playwright starts the Azure Static Web Apps emulator on port 4280 and serves `build/`.
Rebuild after changing the site.
The Legal Notice check needs internet access to reach `www.tapio.one`.

## Contributing

Run `pnpm run format` to format all Markdown and MDX files with Oxfmt, including regenerated OpenAPI pages.
Run `pnpm run format:check` to check formatting without changing files.
Run `pnpm run typecheck` to check the TypeScript configuration and sidebars before building.

Contributions are always welcome!

See [CONTRIBUTING.md](./CONTRIBUTING.md) for ways to get started.

Please adhere to our [code of conduct](./.github/CODE_OF_CONDUCT.md).

## Feedback

If you have any feedback, please reach out to us at developer@tapio.one

## Security

The tapio team takes security bugs seriously. We appreciate your efforts to responsibly disclose your findings! Please refer to our [security policy](./.github/SECURITY.md).

## License

[MIT](./LICENSE)
