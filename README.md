# Note App CLI

A dependency-free Node.js command-line notes app that stores notes in a local JSON file.

This project is intentionally small and practical: it demonstrates command-line parsing, file-system persistence, input validation, duplicate handling, testable business logic, and clean repository hygiene.

## Interview Summary

I built a Node.js Notes CLI that lets users add, list, read, and remove notes from the terminal. The app stores notes in a local JSON file, validates required input, prevents duplicate titles case-insensitively, and separates command-line parsing from note storage logic so the core behavior can be tested. I also removed committed dependencies and local data, added automated tests with Node's built-in test runner, and documented the project as a clean portfolio repository.

## Features

- Add notes with a title and optional body.
- List saved notes alphabetically.
- Read a note by title.
- Remove a note by title.
- Store notes in `notes.json`.
- Prevent duplicate note titles.
- Use `NOTES_FILE` to point the app at a custom data file.
- Run tests without third-party packages.
- No runtime dependencies.

## Tech Stack

- Node.js
- JavaScript
- Node `fs` module
- Node built-in test runner

## Project Structure

```text
.
├── app.js              # CLI entrypoint and argument parsing
├── notes.js            # Notes storage and business logic
├── test/notes.test.js  # Automated tests
├── package.json
├── package-lock.json
└── README.md
```

## Requirements

- Node.js 18 or newer

## Setup

Install from the project root:

```bash
npm install
```

The project has no runtime dependencies, but `npm install` verifies the lockfile and prepares npm scripts.

## Usage

Show help:

```bash
node app.js --help
```

Add a note:

```bash
node app.js add --title "Interview prep" --body "Review Node.js file system APIs"
```

List notes:

```bash
node app.js list
```

Read a note:

```bash
node app.js read --title "Interview prep"
```

Remove a note:

```bash
node app.js remove --title "Interview prep"
```

## Custom Data File

By default, the app writes to `notes.json` in the current working directory.

Use `NOTES_FILE` to choose another location:

```bash
NOTES_FILE=/tmp/my-notes.json node app.js add --title "Demo" --body "Stored outside the repo"
```

## Run Tests

```bash
npm test
```

The tests create temporary files and do not depend on a local `notes.json`.

## Portfolio Notes

This project demonstrates:

- Node.js CLI design.
- File-based persistence.
- Defensive input validation.
- Separation between CLI and business logic.
- Automated testing with no external test framework.
- Dependency cleanup and secure repository hygiene.
