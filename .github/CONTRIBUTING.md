# Important checks
- Follow the ESLint rules.
- Before opening a pull request, run the tests and checks below. Add tests when changing existing behavior or adding a feature.

## Issues
Should be in the format:

```text
**Type:**
- [x] bug  
- [ ] feature
- [ ] enhancement
- [ ] question
 
**Environment:**
 - OS: Windows 10
 - Browser: Chrome 63
 - Library Version: 0.6.4
 
**I'm going to open a PR:**
- [x] yes
- [ ] no
 
**Description:**  
The polyline doesn't appear
```

## Pull Requests
- On the description of the pull request set the issue id for closing it:
```text
Now the polyline appears normally. Closes #41
```

## Following the guideline
Please follow the above rules, so the repo can stay consistent and easy for everyone finding questions and
already solved issues. Be aware that your PR can be denied if you don't follow then :cry:

# Developing

Install dependencies and start the demo server:

```sh
yarn install
yarn start
```

The development harness runs at `http://localhost:8080`; its entry point is `dev-env/index.ts`.
The public showcase is the separate React app in `docs/`, migrated from the former `gh-pages` branch. GitHub Pages should publish the `master` branch's `/docs` folder.
To run the showcase locally, build the library from the repository root, then run `npm ci && npm run dev` from `docs/`. Run `npm run build` there to regenerate the tracked Pages output in `docs/index.html` and `docs/assets/`.

## Testing and Building

Run these checks before opening a pull request:

```
yarn test
yarn typecheck
yarn lint
yarn build
```

## Local Codacy Analysis

Install Codacy's local analysis and Cloud CLIs once:

```sh
npm install --global @codacy/analysis-cli @codacy/codacy-cloud-cli
codacy-analysis analyze . --install-dependencies
```

Then check only the current branch's changes before pushing:

```sh
yarn codacy:diff
```

The local analysis CLI runs without a Codacy token. The Cloud CLI needs `codacy login` for remote repository and pull request data.

## Build

To build the latest version from source, run:

```
yarn build
```
Build files are written to the *dist/* directory.
