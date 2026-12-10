# Releasing the TypeScript SDK

The package is `@kora/extension-sdk`. Its first registry publication must be public. `package.json` sets the public npm registry and visibility, and `prepack` builds `dist/` from a clean checkout so `npm pack` creates an installable artifact.

Current GitHub configuration: the `npm-publish` environment requires approval by `asenawritescode`, does not allow administrator bypass, and allows deployment only from tags matching `v*`. Protecting who may create those release tags remains a separate repository ruleset task.

## One-time npm setup

Before the first publication, an npm organization owner must:

1. Confirm that the `@kora` scope is controlled by the intended Kora organization and that the release maintainer has publish permission and two-factor authentication.
2. Publish the reviewed first package version from the SDK repository using an authorized npm session. The first publication creates the package entry required to configure its trusted publisher.
3. In npm package settings, add a GitHub Actions trusted publisher for organization/user `asenawritescode`, repository `kora-ts-extension-sdk`, workflow filename `publish.yml`, and environment `npm-publish`. Allow direct `npm publish` for this workflow.
4. The `npm-publish` environment is already configured with a required reviewer, no administrator bypass, and a `v*` tag deployment policy. Configure a repository ruleset that limits creation of `v*` tags to release maintainers.
5. Confirm the trusted publisher's first successful publish within npm's two-day validation window. npm generates provenance for public packages published from this public repository through GitHub Actions OIDC.

Do not put an npm write token in repository secrets. If trusted publishing cannot be configured, stop and have the npm organization owner choose and document an alternative before release.

## Each release

1. Update `version` in `package.json` and record user-facing changes in the release notes.
2. From a clean checkout, run `bun install --frozen-lockfile`, `npm run prepublishOnly`, `npm run check:contracts`, `npm run check:example`, and `npm pack --dry-run --json`. Confirm that the package includes `dist/index.js`, `dist/index.d.ts`, `README.md`, and `LICENSE`.
3. Review the exact package archive and its SHA-256 before creating a `v<version>` tag.
4. Create the protected version tag. The `Publish npm package` workflow checks that the tag matches `package.json`, verifies the packed files, and waits for approval in the `npm-publish` environment before using npm OIDC.
5. Verify the published version, package contents, registry integrity, and provenance from npm before announcing the release.

The current workflow cannot publish until the one-time npm trusted publisher and GitHub environment settings above exist. It does not itself create the npm scope or transfer package ownership.
