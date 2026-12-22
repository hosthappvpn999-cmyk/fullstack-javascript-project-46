export default function formatStylish(diff) {
  const lines = diff.flatMap((node) => {
    switch (node.type) {
      case "added":
        return [`  + ${node.key}: ${node.value}`];
      case "removed":
        return [`  - ${node.key}: ${node.value}`];
      case "unchanged":
        return [`    ${node.key}: ${node.value}`];
      case "changed":
        return [`  - ${node.key}: ${node.oldValue}`, `  + ${node.key}: ${node.newValue}`];
      default:
        throw new Error(`Unknown node type: ${node.type}`);
    }
  });

  return ["{", ...lines, "}"].join("\n");
}
