import { unified } from "unified";
import markdown from "remark-parse";
import prism from "remark-prism";

const cleanNode = (node) => {
  delete node.position;
  if (node.value === undefined) delete node.value;
  if (node.tagName === undefined) delete node.tagName;
  if (node.data) {
    delete node.data.hName;
    delete node.data.hChildren;
    delete node.data.hProperties;
  }

  if (node.children) node.children.forEach(cleanNode);

  return node;
};

const parseMarkdown = (content) => {
  const engine = unified().use(markdown).use(prism);
  const parsedAst = engine.parse(content);
  const processedAst = engine.runSync(parsedAst);

  cleanNode(processedAst);

  return processedAst || "";
};

export default parseMarkdown;
