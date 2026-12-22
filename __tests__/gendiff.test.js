import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import genDiff from "../src/index.js";

const getFixturePath = (filename) => resolve(import.meta.dirname, "../__fixtures__", filename);
const readFixture = (filename) => readFileSync(getFixturePath(filename), "utf8").trimEnd();

test("compares nested JSON files", () => {
  const result = genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"));
  expect(result).toBe(readFixture("expected-stylish.txt"));
});

test("accepts relative paths", () => {
  const result = genDiff("__fixtures__/file1.json", "__fixtures__/file2.json");
  expect(result).toBe(readFixture("expected-stylish.txt"));
});

test("compares nested YAML files", () => {
  const result = genDiff(getFixturePath("file1.yml"), getFixturePath("file2.yaml"));
  expect(result).toBe(readFixture("expected-stylish.txt"));
});

test("compares JSON and YAML files", () => {
  const result = genDiff(getFixturePath("file1.json"), getFixturePath("file2.yaml"));
  expect(result).toBe(readFixture("expected-stylish.txt"));
});

test("formats JSON differences as plain text", () => {
  const result = genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"), "plain");
  expect(result).toBe(readFixture("expected-plain.txt"));
});

test("formats YAML differences as plain text", () => {
  const result = genDiff(getFixturePath("file1.yml"), getFixturePath("file2.yaml"), "plain");
  expect(result).toBe(readFixture("expected-plain.txt"));
});

test.each([
  ["file1.json", "file2.json"],
  ["file1.yml", "file2.yaml"],
])("formats %s and %s in stylish format explicitly", (file1, file2) => {
  const result = genDiff(getFixturePath(file1), getFixturePath(file2), "stylish");
  expect(result).toBe(readFixture("expected-stylish.txt"));
});

test.each([
  ["file1.json", "file2.json"],
  ["file1.yml", "file2.yaml"],
])("formats %s and %s as JSON", (file1, file2) => {
  const result = genDiff(getFixturePath(file1), getFixturePath(file2), "json");
  expect(JSON.parse(result)).toEqual(JSON.parse(readFixture("expected-json.json")));
});

test("rejects unsupported file formats", () => {
  expect(() =>
    genDiff(getFixturePath("expected-stylish.txt"), getFixturePath("file2.json")),
  ).toThrow("Unsupported format: txt");
});

test("rejects unsupported output formats", () => {
  expect(() =>
    genDiff(getFixturePath("file1.json"), getFixturePath("file2.json"), "unknown"),
  ).toThrow("Unsupported output format: unknown");
});
