import { describe, it, expect } from "vitest";
import parseMarkdown from "../markdown.js";

describe("parseMarkdown", () => {
  it("should parse simple markdown text", () => {
    const content = "# Hello World\n\nThis is a test.";
    const result = parseMarkdown(content);
    
    expect(result).toBeDefined();
    expect(result.type).toBe("root");
    expect(result.children).toBeDefined();
    expect(result.children.length).toBeGreaterThan(0);
  });

  it("should parse markdown with headings", () => {
    const content = "# Heading 1\n## Heading 2\n### Heading 3";
    const result = parseMarkdown(content);
    
    expect(result.children).toBeDefined();
    const headingNodes = result.children.filter(child => child.type === "heading");
    expect(headingNodes.length).toBe(3);
  });

  it("should parse markdown with code blocks", () => {
    const content = "```javascript\nconst x = 1;\n```";
    const result = parseMarkdown(content);
    
    expect(result).toBeDefined();
    // Code blocks may be parsed as different node types depending on prism
    const codeNodes = result.children.filter(child => 
      child.type === "code" || child.type === "inlineCode"
    );
    expect(codeNodes.length).toBeGreaterThan(0);
  });

  it("should parse empty string", () => {
    const result = parseMarkdown("");
    expect(result).toBeDefined();
    expect(result.type).toBe("root");
  });

  it("should clean node positions and data properties", () => {
    const content = "# Test";
    const result = parseMarkdown(content);
    
    // Check that position is deleted
    expect(result.position).toBeUndefined();
    
    // Check that children don't have position
    result.children.forEach(child => {
      expect(child.position).toBeUndefined();
    });
  });

  it("should handle multiple paragraphs", () => {
    const content = "Paragraph 1\n\nParagraph 2\n\nParagraph 3";
    const result = parseMarkdown(content);
    
    const paragraphNodes = result.children.filter(child => child.type === "paragraph");
    expect(paragraphNodes.length).toBe(3);
  });

  it("should parse markdown with lists", () => {
    const content = "- Item 1\n- Item 2\n- Item 3";
    const result = parseMarkdown(content);
    
    const listNodes = result.children.filter(child => child.type === "list");
    expect(listNodes.length).toBeGreaterThan(0);
  });

  it("should parse markdown with links", () => {
    const content = "[Link text](https://example.com)";
    const result = parseMarkdown(content);
    
    const linkNodes = result.children.filter(child => child.type === "link");
    expect(linkNodes.length).toBeGreaterThan(0);
  });
});
