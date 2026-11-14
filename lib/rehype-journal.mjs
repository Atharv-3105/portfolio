/**
 * Post structure, applied after rehype-slug:
 *  - every H2 gets an aria-hidden "01".."06" number span
 *  - everything from the 6th H2 to the end of the post is wrapped in
 *    <section class="stuck">, so "If you're stuck on this" renders as the checklist box.
 * Authors only write plain `## Heading` lines.
 */
export default function rehypeJournal() {
  return (tree) => {
    let count = 0;
    let stuckIndex = -1;

    tree.children.forEach((node, index) => {
      if (node.type !== "element" || node.tagName !== "h2") return;
      count += 1;
      node.properties = { ...node.properties, className: ["post-h2"] };
      node.children.unshift({
        type: "element",
        tagName: "span",
        properties: { className: ["h2-num"], ariaHidden: "true" },
        children: [{ type: "text", value: String(count).padStart(2, "0") }],
      });
      if (count === 6) stuckIndex = index;
    });

    if (stuckIndex >= 0) {
      const heading = tree.children[stuckIndex];
      const rest = tree.children.splice(stuckIndex);
      const id = heading.properties?.id;
      tree.children.push({
        type: "element",
        tagName: "section",
        properties: { className: ["stuck"], ariaLabelledBy: typeof id === "string" ? [id] : undefined },
        children: rest,
      });
    }
  };
}
