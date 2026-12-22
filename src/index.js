import { readFileSync } from "node:fs";
import { extname, resolve } from "node:path";
import _ from "lodash";
import parse from "./parsers.js";

function readData(filepath) {
  const content = readFileSync(resolve(filepath), "utf8");
  const format = extname(filepath).slice(1);
  return parse(content, format);
}

export default function genDiff(filepath1, filepath2) {
  const data1 = readData(filepath1);
  const data2 = readData(filepath2);
  const keys = _.sortBy([...new Set([...Object.keys(data1), ...Object.keys(data2)])]);

  const lines = keys.flatMap((key) => {
    if (!Object.hasOwn(data1, key)) {
      return [`  + ${key}: ${data2[key]}`];
    }

    if (!Object.hasOwn(data2, key)) {
      return [`  - ${key}: ${data1[key]}`];
    }

    if (data1[key] === data2[key]) {
      return [`    ${key}: ${data1[key]}`];
    }

    return [`  - ${key}: ${data1[key]}`, `  + ${key}: ${data2[key]}`];
  });

  return ["{", ...lines, "}"].join("\n");
}
