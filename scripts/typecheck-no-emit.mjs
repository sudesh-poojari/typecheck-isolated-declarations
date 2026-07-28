import { spawn } from "node:child_process";

const root = new URL("../", import.meta.url);
const tsc = new URL("../node_modules/typescript/bin/tsc", import.meta.url);
const layers = [
  ["packages/foo/tsconfig.json", "packages/baz/tsconfig.json"],
  ["packages/bar/tsconfig.json", "packages/qux/tsconfig.json"]
];

const check = (config) => new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [tsc.pathname, "--noEmit", "--project", config, "--pretty", "false"], {
    cwd: root,
  });

  child.stdout.pipe(process.stdout);
  child.stderr.pipe(process.stderr);
  child.on("error", reject);
  child.on("close", (code) => resolve(code === 0));
});

for (const layer of layers) {
  const successful = await Promise.all(layer.map(check));
  if (successful.every(Boolean)) {
    continue;
  }

  console.error("Semantic type-check failed without emitting files.");
  process.exitCode = 1;
  break;
}

if (process.exitCode !== 1) {
  console.log("Full semantic type-check completed without emitting files.");
}
