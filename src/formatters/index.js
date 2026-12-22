import formatStylish from "./stylish.js";
import formatPlain from "./plain.js";

export default function formatDiff(diff, format) {
  switch (format) {
    case "stylish":
      return formatStylish(diff);
    case "plain":
      return formatPlain(diff);
    default:
      throw new Error(`Unsupported output format: ${format}`);
  }
}
