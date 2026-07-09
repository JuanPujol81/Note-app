#!/usr/bin/env node

const {
  addNote,
  listNotes,
  readNote,
  removeNote,
} = require("./notes");

const colors = {
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  bold: "\x1b[1m",
  reset: "\x1b[0m",
};

function colorize(color, value) {
  if (!process.stdout.isTTY) {
    return value;
  }

  return `${colors[color]}${value}${colors.reset}`;
}

function getHelpText() {
  return `Notes CLI

Usage:
  node app.js add --title "Book idea" --body "Read about Flask testing"
  node app.js list
  node app.js read --title "Book idea"
  node app.js remove --title "Book idea"

Commands:
  add       Add a note with --title and optional --body
  list      List note titles
  read      Print one note by title
  remove    Remove one note by title

Options:
  --title, -t   Note title
  --body, -b    Note body
  --help, -h    Show help
`;
}

function parseArgs(argv) {
  const [command, ...tokens] = argv;
  const options = {};

  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const nextToken = tokens[index + 1];

    if (token === "--help" || token === "-h") {
      options.help = true;
      continue;
    }

    if (token === "--title" || token === "-t") {
      options.title = nextToken;
      index += 1;
      continue;
    }

    if (token === "--body" || token === "-b") {
      options.body = nextToken;
      index += 1;
      continue;
    }

    throw new Error(`Unknown option: ${token}`);
  }

  return {
    command,
    options,
  };
}

function printResult(result) {
  console.log(colorize(result.ok ? "green" : "red", result.message));
}

function run(argv = process.argv.slice(2)) {
  let parsedArgs;

  try {
    parsedArgs = parseArgs(argv);
  } catch (error) {
    console.error(colorize("red", error.message));
    console.log(getHelpText());
    return 1;
  }

  const { command, options } = parsedArgs;

  if (!command || options.help || command === "help") {
    console.log(getHelpText());
    return 0;
  }

  if (command === "add") {
    const result = addNote(options.title, options.body);
    printResult(result);
    return result.ok ? 0 : 1;
  }

  if (command === "remove") {
    const result = removeNote(options.title);
    printResult(result);
    return result.ok ? 0 : 1;
  }

  if (command === "list") {
    const notes = listNotes();

    if (notes.length === 0) {
      console.log("No notes yet.");
      return 0;
    }

    console.log(colorize("bold", "Your notes:"));
    notes.forEach((note) => console.log(`- ${note.title}`));
    return 0;
  }

  if (command === "read") {
    const result = readNote(options.title);

    if (!result.ok) {
      printResult(result);
      return 1;
    }

    console.log(colorize("yellow", result.note.title));
    console.log(result.note.body || "(empty note)");
    return 0;
  }

  console.error(colorize("red", `Unknown command: ${command}`));
  console.log(getHelpText());
  return 1;
}

if (require.main === module) {
  process.exitCode = run();
}

module.exports = {
  getHelpText,
  parseArgs,
  run,
};
