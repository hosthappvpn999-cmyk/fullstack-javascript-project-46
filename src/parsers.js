import { load } from "js-yaml";

export default function parse(content, format) {
  if (format === "json") {
    return JSON.parse(content);
  }

  if (format === "yml" || format === "yaml") {
    return load(content);
  }

  throw new Error(`Unsupported format: ${format}`);
}
