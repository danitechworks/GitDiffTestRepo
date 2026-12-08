# GitDiffTestRepo

A **test fixture repository** for a Git diff viewer component. It is not a functional
application: the source files exist only so that each branch produces a small,
predictable diff that API responses and frontend rendering can be tested against.

## Repository layout

| Path | Purpose |
|---|---|
| `src/Models/User.cs`, `src/Services/UserService.cs`, `src/Utils/Calculator.cs` | C# samples |
| `web/app.ts`, `web/utils.ts` | TypeScript samples |
| `web/index.html`, `web/styles.css` | HTML / CSS samples |
| `config/appsettings.json` | JSON sample |
| `docs/CHANGELOG.md` | Markdown sample |
| `data/large-data.txt` | 1,200-line text file used by the large diff |
| `assets/icon.png` | Small binary file |
| `.gitattributes` | Disables line-ending conversion (`* -text`) so diffs are byte-identical on every OS |

## How the branches are structured

- `main` has a single commit, **"Add baseline fixture files"**, which contains every
  fixture file plus `README.md`, `.gitattributes` and `.gitignore`.
- Every `feature/*` branch is created from that commit, and none of them is merged into `main`.
- Because `main` is exactly the merge base of every branch, the **direct (two-dot)** and
  **three-dot** comparisons produce identical results:

  ```bash
  git diff main feature/<name>       # direct comparison of the two branch tips
  git diff main...feature/<name>     # changes on the branch since the merge base
  ```

  Neither form shows unrelated files. If a commit is ever added to `main`, the two-dot form
  will start including that commit's changes (reversed), while the three-dot form will not.

## Test branches

All counts were measured with both `git diff -M --numstat main <branch>` and
`git diff -M --numstat main...<branch>`; the outputs are identical.

| Branch | Commits | Files | Added | Removed | Hunks |
|---|---|---|---|---|---|
| `feature/added-lines` | 1 | 1 | 15 | 0 | 1 |
| `feature/removed-lines` | 1 | 1 | 0 | 8 | 1 |
| `feature/modified-lines` | 3 | 2 | 5 | 5 | 3 |
| `feature/multiple-hunks` | 1 | 1 | 6 | 2 | 3 |
| `feature/new-file` | 1 | 1 | 13 | 0 | 1 |
| `feature/deleted-file` | 1 | 1 | 0 | 6 | 1 |
| `feature/renamed-file` | 1 | 1 (rename) | 1 | 1 | 1 |
| `feature/large-diff` | 1 | 2 | 1,500 | 1,200 | 2 |
| `feature/multiple-files` | 1 | 4 | 11 | 22 | 4 |
| `feature/formatting` | 1 | 2 | 13 | 8 | 2 |
| `feature/binary-file` | 1 | 2 | binary | binary | 0 |

### `feature/added-lines`
Adds `Multiply` and `Divide` methods to `src/Utils/Calculator.cs`.
**Expected:** 1 file, **+15 / −0**, one hunk containing only additions.

### `feature/removed-lines`
Removes the `truncate` and `isBlank` functions from `web/utils.ts`.
**Expected:** 1 file, **+0 / −8**, one hunk containing only deletions.

### `feature/modified-lines`
Three separate commits, so individual commits can be compared:

| # | Commit message | File | +/− |
|---|---|---|---|
| 1 | Rename User.Email to EmailAddress | `src/Models/User.cs` | +1 / −1 |
| 2 | Use string interpolation in GetDisplayName | `src/Models/User.cs` | +1 / −1 |
| 3 | Adjust page colors and heading size | `web/styles.css` | +3 / −3 |

**Expected total:** 2 files, **+5 / −5**.

### `feature/multiple-hunks`
Changes widely separated parts of `src/Services/UserService.cs`: a `using` near the top,
`GetByEmail` in the middle and `GetDisplayNames` at the bottom.
**Expected:** 1 file, **+6 / −2**, **3 hunks** (`@@ -1,6`, `@@ -21,7`, `@@ -76,6`).

### `feature/new-file`
Adds `web/validators.ts`.
**Expected:** status `A`, **+13 / −0**, `--- /dev/null` in the patch.

### `feature/deleted-file`
Deletes `docs/CHANGELOG.md`.
**Expected:** status `D`, **+0 / −6**, `+++ /dev/null` in the patch.

### `feature/renamed-file`
Renames `src/Utils/Calculator.cs` to `src/Utils/MathCalculator.cs` and changes only the class name.
**Expected:** status `R084` (84% similarity) with rename detection (`-M`), **+1 / −1**.
Without `-M` (or with `--no-renames`) Git shows one deleted file (−14) and one added file (+14).

### `feature/large-diff`
Rewrites every line of `data/large-data.txt` and adds `data/audit-log.txt`.
**Expected:** 2 files, **+1,500 / −1,200** (large-data.txt +1,200/−1,200, audit-log.txt +300/−0).
Use it to test collapsed or lazy rendering of large diffs.

### `feature/multiple-files`
One commit that changes several files at once:

| File | Status | +/− |
|---|---|---|
| `config/appsettings.json` | M | +2 / −2 |
| `web/index.html` | M | +1 / −1 |
| `web/api.ts` | A | +8 / −0 |
| `web/utils.ts` | D | +0 / −19 |

**Expected total:** 4 files, **+11 / −22**.

### `feature/formatting`
Edge cases for whitespace and character rendering:

- `web/app.ts` (+11 / −7):
  - trailing spaces on the first line
  - added blank lines
  - indentation changed from 4 spaces to 2 spaces
  - spaces replaced with **tab** indentation
  - a single line ending in **CRLF** (`\r\n`)
  - a line longer than 400 characters
- `web/index.html` (+2 / −1): HTML entities, quotes, backslash, `|`, `$`, Unicode
  (`åäö`, `日本語`, smart quotes, `…`, `€`) and emoji (`🚀 🎉`).

**Expected total:** 2 files, **+13 / −8**. With `git diff -w` the whitespace-only
lines in `app.ts` disappear from the output.

### `feature/binary-file`
Modifies `assets/icon.png` (blue → red 16×16 image) and adds `assets/logo.png` (32×32).
**Expected:** `Binary files ... differ` in the patch; `--numstat` reports `-  -` for both files;
`--stat` shows `Bin 136 -> 136 bytes` and `Bin 0 -> 158 bytes`.

## Example commands

```bash
# Summary of a branch (both forms give the same result)
git diff -M --stat main feature/added-lines
git diff -M --stat main...feature/added-lines

# Exact added/removed counts per file
git diff -M --numstat main...feature/large-diff

# File status letters (A/M/D/R)
git diff -M --name-status main...feature/multiple-files

# Count hunks
git diff main...feature/multiple-hunks | grep -c '^@@'

# Compare individual commits on modified-lines
git log --oneline main..feature/modified-lines
git diff feature/modified-lines~3 feature/modified-lines~2   # commit 1
git diff feature/modified-lines~2 feature/modified-lines~1   # commit 2
git diff feature/modified-lines~1 feature/modified-lines     # commit 3

# Rename detection on / off
git diff -M main...feature/renamed-file
git diff --no-renames main...feature/renamed-file

# Whitespace handling
git diff main...feature/formatting
git diff -w main...feature/formatting

# Binary files
git diff --stat main...feature/binary-file
```

In PowerShell, replace `grep -c '^@@'` with
`(git diff main...feature/multiple-hunks | Select-String '^@@').Count`.
