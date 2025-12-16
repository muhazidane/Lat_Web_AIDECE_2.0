#!/usr/bin/env node

const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const args = process.argv.slice(2);

if (args.length === 0) {
  console.error(
    "Usage: node scripts/run-next-with-localstorage.cjs <next-command> [...args]",
  );
  process.exit(1);
}

const localStorageFile = path.resolve(".next/localstorage.json");
fs.mkdirSync(path.dirname(localStorageFile), { recursive: true });

const extraOption = `--localstorage-file=${localStorageFile}`;
const nodeOptions = [process.env.NODE_OPTIONS, extraOption]
  .filter(Boolean)
  .join(" ")
  .trim();

const child = spawn(
  process.execPath,
  [require.resolve("next/dist/bin/next"), ...args],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_OPTIONS: nodeOptions,
    },
  },
);

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});

child.on("error", (error) => {
  console.error(error);
  process.exit(1);
});
