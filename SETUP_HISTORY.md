# Setup History

This repository was initialized locally on 2026-04-06 and connected to GitHub.

## Local repository setup

Completed on this PC:

1. Created the Expo + React Native starter project in `web-ai/`.
2. Ran `git init` in this directory.
3. Configured Git identity for this repository:
   - `user.name=YUSUKE`
   - `user.email=y.tsuchida0914@gmail.com`
4. Created the first commit.
5. Renamed the branch to `main`.
6. Added GitHub remote:
   - `origin=https://github.com/tyusuke14/web-ai.git`

## Current status

- Local Git repository exists.
- First commit exists.
- GitHub remote is configured.
- Push over HTTPS failed because GitHub authentication was not configured on this PC yet.

## Recommended GitHub auth setup

Recommended approach: SSH

Why:

- Easier repeated `push` / `pull`
- Better for working across multiple PCs
- No need to enter username/password for each push

## Other PC setup checklist

On another PC, either:

1. Clone this repository after it is pushed:
   - `git clone git@github.com:tyusuke14/web-ai.git`

Or if the project already exists locally:

1. Enter the project directory.
2. Run `git init` only if `.git` does not exist.
3. Set Git identity if needed:
   - `git config user.name "YUSUKE"`
   - `git config user.email "y.tsuchida0914@gmail.com"`
4. Add or update the remote:
   - `git remote add origin git@github.com:tyusuke14/web-ai.git`
5. Pull or push after SSH authentication is configured.

## Notes

- Git identity settings can be the same on every PC.
- SSH keys are created per PC. Each PC needs its own SSH key added to GitHub, unless you securely copy an existing key pair.

## Cross-PC continuity note

To preserve project context across multiple PCs, repository files were added for handoff and memory:

- `PROJECT_CONTEXT.md`
- `NEXT_STEPS.md`
- `SESSION_LOG.md`

These files should be read after cloning or pulling on another PC so work can resume without relying on chat memory.
