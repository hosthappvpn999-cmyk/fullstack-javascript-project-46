#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import genDiff from "../src/index.js";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    version: { type: "boolean", short: "V" },
    format: { type: "string", short: "f", default: "stylish" },
    help: { type: "boolean", short: "h" },
  },
});

if (values.help) {
  console.log(`Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`);
} else if (values.version) {
  const packageInfo = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  console.log(packageInfo.version);
} else if (positionals.length === 2) {
  const [filepath1, filepath2] = positionals;
  console.log(genDiff(filepath1, filepath2, values.format));
} else {
  console.error("Usage: gendiff [options] <filepath1> <filepath2>");
  process.exitCode = 1;
}
