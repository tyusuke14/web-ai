# Project Context

## Goal

This repository is for a personal app project that should be easy to continue from multiple PCs.

Primary requirement:

- Work on one PC during the day
- Work on another PC at night
- Avoid losing progress or project context when switching PCs
- Let Codex recover context by reading files in this repository instead of relying on chat memory

## Current project direction

- Repository name: `web-ai`
- Current app base: Expo + React Native
- Current intention: continue development in a way that can be resumed from another PC after `git pull`

## Source of truth

The source of truth is this Git repository and GitHub remote, not chat history.

To continue safely on another PC:

1. Clone or pull the repository
2. Read `PROJECT_CONTEXT.md`
3. Read `NEXT_STEPS.md`
4. Read `SESSION_LOG.md`
5. Continue work from the latest committed state

## Environment strategy

- Use GitHub to sync work between PCs
- Keep project context in repository files
- Do not depend on VPS or paid infrastructure
- Docker may still be used later if needed, but it is not required to preserve project memory across PCs

## Important note

Uncommitted local changes do not move to the other PC.
To preserve progress across PCs, changes must be committed and pushed.
