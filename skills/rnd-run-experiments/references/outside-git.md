# Work outside a git repository

Read this in Phase 0, before the spec is saved, when `git -C "<material directory>" rev-parse --show-toplevel` finds no repository, and again at wrap-up when the result returns to the original.

## Make the temporary copy

When the copy of this spec already exists, it belongs to an existing run: use it and go on to Phase 0.4. If the original changed since the copy was made, say so and ask the user which version to work on.

Otherwise make the copy with its own repository. Tell the user where it is. When the material is large, copy only what the scope and the measurement need and keep the relative paths.

```bash
MATERIAL_DIR="<absolute path of the material directory>";
COPY_DIR="${XDG_CACHE_HOME:-$HOME/.cache}/rndsb/rnd-run-experiments/<spec-name>/copy";
[ ! -e "$COPY_DIR" ] || { echo "copy already exists: $COPY_DIR" >&2; exit 1; };
(umask 077; mkdir -p "$COPY_DIR") || exit 1;
cp -R "$MATERIAL_DIR/." "$COPY_DIR/" || exit 1;
git -C "$COPY_DIR" init --quiet || exit 1;
printf '%s\n' '.context/' '.worktrees' '.env*' '!.env.example' >> "$COPY_DIR/.git/info/exclude" || exit 1;
git -C "$COPY_DIR" config user.name >/dev/null || git -C "$COPY_DIR" config user.name "rndsb";
git -C "$COPY_DIR" config user.email >/dev/null || git -C "$COPY_DIR" config user.email "rndsb@localhost";
git -C "$COPY_DIR" add -A && git -C "$COPY_DIR" commit --quiet -m "original" && git -C "$COPY_DIR" tag original || exit 1;
echo "$COPY_DIR"
```

From here the copy is the repository of the run: the working directory, `scope`, the measurement command, and every script call use the copy, never the original. Records still go to the place of records of the user's project, not into the copy. Do not change the original during the run.

## Return the accepted result

Do this only after `rnd-audit-result` passed.

1. Compare the original with the tag `original`. If a file the result changes is different there, show the difference, stop, and ask.
2. Show the user the changed files and the diff from the tag `original` to the final state, limited to `scope.mutable`.
3. Ask whether to write these changes to the original, and wait for an explicit yes. Silence is not approval.
4. After the yes, write only the shown changes to the original and confirm that the changed files match the final state.
5. Without a yes, leave the original as it is and give the user the path of the copy and the branch.

In `mode:return-to-caller`, do not write to the original: return the copy in `repository` and leave the question to the caller.

Keep the copy until the user says that it can be removed.
