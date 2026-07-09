const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const {
  addNote,
  listNotes,
  loadNotes,
  readNote,
  removeNote,
} = require("../notes");
const { parseArgs } = require("../app");

function createTempNotesFile() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "note-app-test-"));
  return path.join(directory, "notes.json");
}

test("adds a note to a JSON store", () => {
  const filePath = createTempNotesFile();
  const result = addNote("Shopping", "Rice and fruit", { filePath });

  assert.equal(result.ok, true);
  assert.equal(result.note.title, "Shopping");
  assert.equal(loadNotes(filePath).length, 1);
});

test("prevents duplicate titles case-insensitively", () => {
  const filePath = createTempNotesFile();

  addNote("Shopping", "Rice", { filePath });
  const result = addNote("shopping", "Fruit", { filePath });

  assert.equal(result.ok, false);
  assert.match(result.message, /already exists/);
  assert.equal(loadNotes(filePath).length, 1);
});

test("reads notes by title case-insensitively", () => {
  const filePath = createTempNotesFile();

  addNote("Project idea", "Build a CLI", { filePath });
  const result = readNote("project IDEA", { filePath });

  assert.equal(result.ok, true);
  assert.equal(result.note.body, "Build a CLI");
});

test("removes a note by title", () => {
  const filePath = createTempNotesFile();

  addNote("Temporary", "Delete me", { filePath });
  const result = removeNote("Temporary", { filePath });

  assert.equal(result.ok, true);
  assert.deepEqual(loadNotes(filePath), []);
});

test("lists notes alphabetically", () => {
  const filePath = createTempNotesFile();

  addNote("Zebra", "", { filePath });
  addNote("Alpha", "", { filePath });

  assert.deepEqual(
    listNotes({ filePath }).map((note) => note.title),
    ["Alpha", "Zebra"],
  );
});

test("parses command line options", () => {
  assert.deepEqual(parseArgs(["add", "--title", "Demo", "--body", "Body"]), {
    command: "add",
    options: {
      title: "Demo",
      body: "Body",
    },
  });
});
