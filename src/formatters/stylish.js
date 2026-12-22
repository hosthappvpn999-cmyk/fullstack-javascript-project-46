import _ from "lodash";

const indentSize = 4;
const signWidth = 2;

function stringify(value, level) {
  if (!_.isPlainObject(value)) {
    return String(value);
  }

  const indent = " ".repeat((level + 1) * indentSize);
  const closingIndent = " ".repeat(level * indentSize);
  const lines = Object.entries(value).map(
    ([key, nestedValue]) => `${indent}${key}: ${stringify(nestedValue, level + 1)}`,
  );
  return ["{", ...lines, `${closingIndent}}`].join("\n");
}

function formatTree(diff, level) {
  const indent = " ".repeat(level * indentSize - signWidth);
  const closingIndent = " ".repeat((level - 1) * indentSize);
  const lines = diff.flatMap((node) => {
    switch (node.type) {
      case "nested":
        return [`${indent}  ${node.key}: ${formatTree(node.children, level + 1)}`];
      case "added":
        return [`${indent}+ ${node.key}: ${stringify(node.value, level)}`];
      case "removed":
        return [`${indent}- ${node.key}: ${stringify(node.value, level)}`];
      case "unchanged":
        return [`${indent}  ${node.key}: ${stringify(node.value, level)}`];
      case "changed":
        return [
          `${indent}- ${node.key}: ${stringify(node.oldValue, level)}`,
          `${indent}+ ${node.key}: ${stringify(node.newValue, level)}`,
        ];
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  });

  return ["{", ...lines, `${closingIndent}}`].join("\n");
}

export default function formatStylish(diff) {
  return formatTree(diff, 1);
}
