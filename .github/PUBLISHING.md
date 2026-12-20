# Publishing

Releases are published from GitHub Actions with npm Trusted Publishing. The
workflow runs when a `v*` tag is pushed, or when it is manually dispatched for
an existing tag. It checks that the tag version matches `package.json`, runs
tests, TypeScript checks, lint, and then publishes. `npm publish` runs the
package's `prepublishOnly` script to typecheck and build the distributions.

## One-time npm setup

In the npm package settings for `leaflet-ant-path`, add a GitHub Actions trusted
publisher with:

- Owner: `rubenspgcavalcante`
- Repository: `leaflet-ant-path`
- Workflow filename: `publish.yml`
- Environment: leave blank

Allow direct publishing (not staging). No npm token or `NPM_TOKEN` GitHub secret
is needed. npm creates provenance automatically for trusted publishes.

## Publish a release

Update `package.json` and the lockfile version, merge the release change to
`master`, and push a matching annotated or lightweight tag, such as `v2.1.0`.
The tag must point to the intended release commit. The workflow publishes to
the `latest` npm dist-tag.

For a tag that was pushed before this workflow was available, open the
`Publish to npm` workflow in GitHub Actions, choose **Run workflow**, select that
tag as the ref, and run it after the trusted publisher is configured.
