import { spawn } from "node:child_process";
import { rm, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const fixture = new URL("../packages/foo/src/__typecheck-ts7-error__.ts", import.meta.url);
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const fixtureSource = `const invalid: string = 123;\n\nexport const typecheckTs7Demo = (): string => invalid;\n`;

const run = (command, args) => new Promise((resolve, reject) => {
  const child = spawn(command, args, { cwd: root, stdio: "inherit" });
  child.on("error", reject);
  child.on("close", (code) => resolve(code ?? 1));
});

let capturedExpectedError = false;
try {
  await writeFile(fixture, fixtureSource);
  const exitCode = await run(npm, ["run", "typecheck:ts7"]);
  if (exitCode === 0) {
    throw new Error("Expected typecheck:ts7 to fail, but it exited successfully.");
  }
  capturedExpectedError = true;
} finally {
  await rm(fixture, { force: true });
  await run(process.execPath, [new URL("./clean.mjs", import.meta.url).pathname]);
}

if (capturedExpectedError) {
  console.log("Expected TS error was captured by typecheck:ts7; temporary source and outputs were cleaned.");
}
