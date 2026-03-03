import { describe, it, expect } from "vitest";
import parseMarkdown from "./markdown";

describe("parseMarkdown", () => {
  it("should parse simple markdown text", () => {
    const content = "# Hello World\n\nThis is a test.";
    const result = parseMarkdown(content);
    expect(result).toBeDefined();
    expect(result.type).toBe("root");
    expect(result.children).toBeDefined();
  });

  it("should parse headings", () => {
    const content = "# Heading 1\n## Heading 2\n### Heading 3";
    const result = parseMarkdown(content);
    const headings = result.children.filter(child => child.type === "heading");
    expect(headings.length).toBe(3);
  });

  it("should parse paragraphs", () => {
    const content = "This is paragraph 1.\n\nThis is paragraph 2.";
    const result = parseMarkdown(content);
    const paragraphs = result.children.filter(child => child.type === "paragraph");
    expect(paragraphs.length).toBe(2);
  });

  it("should parse code blocks", () => {
    const content = "```javascript\nconst x = 1;\n```";
    const result = parseMarkdown(content);
    const codeBlocks = result.children.filter(child => child.type === "code");
    expect(codeBlocks.length).toBe(1);
  });

  it("should handle empty content", () => {
    const content = "";
    const result = parseMarkdown(content);
    expect(result).toBeDefined();
  });

  it("should clean node properties", () => {
    const content = "# Test";
    const result = parseMarkdown(content);
    expect(result.position).toBeUndefined();
    expect(result.children[0].position).toBeUndefined();
  });
});
