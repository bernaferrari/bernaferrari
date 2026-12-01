## Refresh portfolio images

Run `pnpm images:sync --check` to compare the homepage and project directory artwork with the images published by each project. A difference exits with status 1 and lists the affected files.

Run `pnpm images:sync multi-diff` to refresh one project, or `pnpm images:sync` to refresh all of them. Use `--help` for project names. Review the changed images and commit them. The site serves these checked-in copies, so it can build even when an upstream project is unavailable.

The source list and the size, crop, and mask settings live in `sync-project-images.mjs`. Check the Calcula and Wordkeep crops visually when their upstream layouts change.
