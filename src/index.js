import { readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import parse from "./parsers.js";
import buildDiff from "./buildDiff.js";
import formatStylish from "./formatters/stylish.js";

function readData(filepath) {
  const content = readFileSync(resolve(filepath), "utf8");
  const format = extname(filepath).slice(1);
  return parse(content, format);
}

export default function genDiff(filepath1, filepath2) {
  const data1 = readData(filepath1);
  const data2 = readData(filepath2);
  const diff = buildDiff(data1, data2);
  return formatStylish(diff);
}
