#!/usr/bin/env node

import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    version: { type: "boolean", short: "V" },
    help: { type: "boolean", short: "h" },
  },
});

if (values.help) {
  console.log(`Usage: gendiff [options]

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -h, --help           display help for command`);
} else if (values.version) {
  const packageInfo = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  console.log(packageInfo.version);
}
