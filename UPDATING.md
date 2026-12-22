# Updating the pack

Updates are made by hand.

1. In each fork fetch `upstream` and fast-forward `main`.
2. Rebase the branch `rnd`: onto `atlas` in `skills` and `agent-skills`, onto `main` in `compound-engineering-plugin`, `.dotfiles` and `research-engineering-skills`. Resolve conflicts so both the author's change and the pack's edit survive.
3. In `src/manifest.json` set `base` of each updated fork to the author's commit its `rnd` branch stands on.
4. Move the pins: `node scripts/pin.mjs`. `RNDSB_SRC_<KEY>` points a source at a local clone: `POCOCK`, `OSMANI`, `CE`, `CITYPAUL`, `PAPERS`, `HAFT`, `HVE`, `KDENSE`, `ARIS`, `CORESEARCHER`. Without it the repository is asked. Push the `rnd` branches before committing the new pins: CI fetches the pinned commits.
5. Rebuild: `node scripts/build.mjs`. `--out <dir>` builds into another folder, `--manifest <file>` reads another manifest, `RNDSB_TMP` sets where sources are unpacked.
6. Read `build-report.md`: (a) changes in the used files, (b) references to skills the pack does not ship, (c) assembled skills whose sources changed: reconcile each in `src/overlay/skills/<name>/`, (d) differences from the author's text: only the intended ones may be there.
7. Run `npm test` and `npm run check`.
8. Bump `version` in `src/manifest.json` and `package.json`: a new skill or flow is minor, a text fix is patch, a rename or removal is major after 1.0.0. Add a section to `CHANGELOG.md` and rebuild.
9. Commit `src/`, `skills/`, `agents/`, the manifests and `CHANGELOG.md`, then tag `X.Y.Z` without `v`. The repository owner pushes the tag.
