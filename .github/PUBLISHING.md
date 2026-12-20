# Publishing npm workspaces

`leaflet-ant-path` and `react-leaflet-ant-path` publish independently from the
`Publish npm workspace` GitHub Actions workflow. Each release tag selects one
workspace and is checked against that workspace's `package.json` version.

## One-time npm Trusted Publisher setup

Add a GitHub Actions trusted publisher in the npm settings for **both** npm
packages:

| npm package | Owner | Repository | Workflow filename | Environment |
| --- | --- | --- | --- | --- |
| `leaflet-ant-path` | `rubenspgcavalcante` | `leaflet-ant-path` | `publish.yml` | blank |
| `react-leaflet-ant-path` | `rubenspgcavalcante` | `leaflet-ant-path` | `publish.yml` | blank |

Allow direct publishing. No npm token or `NPM_TOKEN` GitHub secret is required;
npm creates provenance automatically for Trusted Publishing.

## Release order

The React adapter has a peer dependency on `leaflet-ant-path`. Publish a new
Leaflet package version first, then publish an adapter version that accepts it.
For example:

1. Update `packages/leaflet-ant-path/package.json`, run the root checks, merge,
   and push `leaflet-ant-path@v2.2.0`.
2. Update `packages/react-leaflet-ant-path/package.json`, run the root checks,
   merge, and push `react-leaflet-ant-path@v2.0.0`.

The tag must point at the merged commit containing that exact package version.
The workflow publishes to npm's `latest` dist-tag. To manually run a release,
select **Publish npm workspace** in GitHub Actions, choose the workspace, and
select its matching version tag as the ref.

The docs/demo workspace is private and is built by CI. It is not published to
npm.
