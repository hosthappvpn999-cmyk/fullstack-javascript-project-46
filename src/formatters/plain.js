import _ from "lodash";

function formatValue(value) {
  if (_.isObject(value)) {
    return "[complex value]";
  }

  if (typeof value === "string") {
    return `'${value}'`;
  }

  return String(value);
}

function formatTree(diff, path) {
  return diff.flatMap((node) => {
    const currentPath = [...path, node.key];
    const property = `Property '${currentPath.join(".")}'`;

    switch (node.type) {
      case "nested":
        return formatTree(node.children, currentPath);
      case "added":
        return [`${property} was added with value: ${formatValue(node.value)}`];
      case "removed":
        return [`${property} was removed`];
      case "changed":
        return [
          `${property} was updated. From ${formatValue(node.oldValue)} to ${formatValue(node.newValue)}`,
        ];
      case "unchanged":
        return [];
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  });
}

export default function formatPlain(diff) {
  return formatTree(diff, []).join("\n");
}
