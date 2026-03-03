import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "fs";
import { join } from "path";
import { TYPE, getDocumentBySlug, getAllDocuments } from "./documents";

// Mock fs module
vi.mock("fs", () => ({
  readFileSync: vi.fn(),
  readdirSync: vi.fn(),
}));

// Mock process.cwd
vi.mock("path", () => ({
  join: vi.fn((...args) => args.join("/")),
}));

describe("documents module", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("TYPE", () => {
    it("should define PROJECTS type", () => {
      expect(TYPE.PROJECTS).toBe("projects");
    });

    it("should define CLIENTS type", () => {
      expect(TYPE.CLIENTS).toBe("clients");
    });
  });

  describe("getDocumentBySlug", () => {
    it("should return document with slug, meta, content, and document", () => {
      const mockMeta = JSON.stringify([{ slug: "test", meta: { title: "Test" } }]);
      const mockContent = "# Test Content";

      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(mockContent)
        .mockReturnValueOnce(mockMeta);

      const result = getDocumentBySlug("test.md", "projects");

      expect(result).toBeDefined();
      expect(result.slug).toBe("test");
      expect(result.content).toBe(mockContent);
      expect(result.meta).toEqual({ title: "Test" });
      expect(result.document).toEqual({ slug: "test", meta: { title: "Test" } });
    });

    it("should remove .md extension from slug", () => {
      const mockMeta = JSON.stringify([{ slug: "test.md", meta: {} }]);
      const mockContent = "# Test";

      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readFileSync)
        .mockReturnValueOnce(mockContent)
        .mockReturnValueOnce(mockMeta);

      const result = getDocumentBySlug("test.md", "projects");

      expect(result.slug).toBe("test");
    });

    it("should throw error if file does not exist", () => {
      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readFileSync).mockImplementation(() => {
        throw new Error("File not found");
      });

      expect(() => getDocumentBySlug("nonexistent", "projects")).toThrow();
    });
  });

  describe("getAllDocuments", () => {
    it("should return list of all documents", () => {
      const mockFiles = ["project1.md", "project2.md", "index.json"];

      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readdirSync).mockReturnValue(mockFiles);

      const result = getAllDocuments("projects");

      expect(result).toEqual([
        { slug: "project1" },
        { slug: "project2" },
      ]);
    });

    it("should filter out index.json file", () => {
      const mockFiles = ["project1.md", "index.json"];

      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readdirSync).mockReturnValue(mockFiles);

      const result = getAllDocuments("projects");

      expect(result.length).toBe(1);
      expect(result[0].slug).toBe("project1");
    });

    it("should return empty array if no documents exist", () => {
      const mockFiles = ["index.json"];

      vi.mocked(join).mockImplementation(() => "/mock/path");
      vi.mocked(fs.readdirSync).mockReturnValue(mockFiles);

      const result = getAllDocuments("projects");

      expect(result).toEqual([]);
    });
  });
});
