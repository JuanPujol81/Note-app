const fs = require("node:fs");
const path = require("node:path");

const DEFAULT_NOTES_FILE = process.env.NOTES_FILE || path.join(process.cwd(), "notes.json");

function normalizeTitle(title) {
  return String(title || "").trim();
}

function normalizeBody(body) {
  return String(body || "").trim();
}

function getNoteKey(title) {
  return normalizeTitle(title).toLowerCase();
}

function loadNotes(filePath = DEFAULT_NOTES_FILE) {
  try {
    const rawNotes = fs.readFileSync(filePath, "utf8");
    const notes = JSON.parse(rawNotes);

    return Array.isArray(notes) ? notes : [];
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw new Error(`Could not read notes file: ${error.message}`);
  }
}

function saveNotes(notes, filePath = DEFAULT_NOTES_FILE) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(notes, null, 2)}\n`);
}

function addNote(title, body = "", options = {}) {
  const filePath = options.filePath || DEFAULT_NOTES_FILE;
  const normalizedTitle = normalizeTitle(title);
  const normalizedBody = normalizeBody(body);

  if (!normalizedTitle) {
    return {
      ok: false,
      message: "A note title is required.",
    };
  }

  const notes = loadNotes(filePath);
  const titleExists = notes.some(
    (note) => getNoteKey(note.title) === getNoteKey(normalizedTitle),
  );

  if (titleExists) {
    return {
      ok: false,
      message: `A note titled "${normalizedTitle}" already exists.`,
    };
  }

  const note = {
    title: normalizedTitle,
    body: normalizedBody,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.push(note);
  saveNotes(notes, filePath);

  return {
    ok: true,
    message: `Added note "${normalizedTitle}".`,
    note,
  };
}

function removeNote(title, options = {}) {
  const filePath = options.filePath || DEFAULT_NOTES_FILE;
  const normalizedTitle = normalizeTitle(title);

  if (!normalizedTitle) {
    return {
      ok: false,
      message: "A note title is required.",
    };
  }

  const notes = loadNotes(filePath);
  const remainingNotes = notes.filter(
    (note) => getNoteKey(note.title) !== getNoteKey(normalizedTitle),
  );

  if (remainingNotes.length === notes.length) {
    return {
      ok: false,
      message: `No note titled "${normalizedTitle}" was found.`,
    };
  }

  saveNotes(remainingNotes, filePath);

  return {
    ok: true,
    message: `Removed note "${normalizedTitle}".`,
  };
}

function listNotes(options = {}) {
  const filePath = options.filePath || DEFAULT_NOTES_FILE;

  return loadNotes(filePath).sort((firstNote, secondNote) =>
    firstNote.title.localeCompare(secondNote.title),
  );
}

function readNote(title, options = {}) {
  const filePath = options.filePath || DEFAULT_NOTES_FILE;
  const normalizedTitle = normalizeTitle(title);

  if (!normalizedTitle) {
    return {
      ok: false,
      message: "A note title is required.",
    };
  }

  const note = loadNotes(filePath).find(
    (storedNote) => getNoteKey(storedNote.title) === getNoteKey(normalizedTitle),
  );

  if (!note) {
    return {
      ok: false,
      message: `No note titled "${normalizedTitle}" was found.`,
    };
  }

  return {
    ok: true,
    note,
  };
}

module.exports = {
  addNote,
  loadNotes,
  listNotes,
  readNote,
  removeNote,
  saveNotes,
};
