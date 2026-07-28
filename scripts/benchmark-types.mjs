import { spawnSync } from "node:child_process";

const root = new URL("../", import.meta.url);
const tsc = new URL("../node_modules/typescript/bin/tsc", import.meta.url);
const repetitions = Number.parseInt(process.env.BENCHMARK_REPETITIONS ?? "5", 10);
const builderCounts = [1, 4];

const run = (command, args) => {
  const result = spawnSync(command, args, { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(result.stdout);
    process.stderr.write(result.stderr);
    throw new Error(`${command} failed with exit code ${result.status}.`);
  }
};

const median = (values) => {
  const ordered = [...values].sort((left, right) => left - right);
  return ordered[Math.floor(ordered.length / 2)];
};

run(process.execPath, [new URL("./generate-benchmark.mjs", import.meta.url).pathname]);

for (const builders of builderCounts) {
  const durations = [];
  for (let round = 1; round <= repetitions; round += 1) {
    run(process.execPath, [new URL("./clean.mjs", import.meta.url).pathname]);
    const started = process.hrtime.bigint();
    run(process.execPath, [tsc.pathname, "-b", "tsconfig.types.json", "--force", "--builders", String(builders), "--pretty", "false"]);
    const milliseconds = Number(process.hrtime.bigint() - started) / 1_000_000;
    durations.push(milliseconds);
    console.log(`builders=${builders}, run=${round}: ${milliseconds.toFixed(1)}ms`);
  }
  console.log(`builders=${builders}, median (${repetitions} runs): ${median(durations).toFixed(1)}ms`);
}
