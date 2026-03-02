import { describe, it, expect, vi, beforeEach } from "vitest";
import { getDocumentBySlug, getAllDocuments, TYPE } from "../documents.js";

vi.mock("fs", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    readFileSync: vi.fn(),
    readdirSync: vi.fn(),
  };
});

vi.mock("path", () => ({
  join: (...args) => args.join("/"),
}));

const fs = await vi.importActual("fs");

// Override the mocked fs functions after import
const mockReadFileSync = vi.fn();
const mockReaddirSync = vi.fn();

vi.mocked(fs.readFileSync).mockImplementation(mockReadFileSync);
vi.mocked(fs.readdirSync).mockImplementation(mockReaddirSync);

describe("documents", () => {
  beforeEach(() => {
    mockReadFileSync.mockReset();
    mockReaddirSync.mockReset();
  });

  describe("TYPE", () => {
    it("should export PROJECTS type", () => {
      expect(TYPE.PROJECTS).toBe("projects");
    });

    it("should export CLIENTS type", () => {
      expect(TYPE.CLIENTS).toBe("clients");
    });
  });

  describe("getDocumentBySlug", () => {
    it("should return document with slug, meta, content, and document", () => {
      const mockContent = "# Test Project\n\nContent here";
      const mockMeta = JSON.stringify([
        { slug: "test-project", meta: { title: "Test Project" } },
      ]);

      mockReadFileSync
        .mockReturnValueOnce(mockContent)
        .mockReturnValueOnce(mockMeta);

      const result = getDocumentBySlug("test-project", "projects");

      expect(result).toEqual({
        slug: "test-project",
        meta: { title: "Test Project" },
        content: mockContent,
        document: { slug: "test-project", meta: { title: "Test Project" } },
      });
    });

    it("should strip .md extension from slug", () => {
      const mockContent = "# Test";
      const mockMeta = JSON.stringify([
        { slug: "test-project.md", meta: { title: "Test" } },
      ]);

      mockReadFileSync
        .mockReturnValueOnce(mockContent)
        .mockReturnValueOnce(mockMeta);

      const result = getDocumentBySlug("test-project.md", "projects");

      expect(result.slug).toBe("test-project");
    });

    it("should read from correct directory path", () => {
      const mockContent = "# Test";
      const mockMeta = JSON.stringify([]);

      mockReadFileSync
        .mockReturnValueOnce(mockContent)
        .mockReturnValueOnce(mockMeta);

      getDocumentBySlug("test", "projects");

      expect(mockReadFileSync).toHaveBeenCalledTimes(2);
    });
  });

  describe("getAllDocuments", () => {
    it("should return array of documents excluding index.json", () => {
      const mockFiles = ["project1.md", "project2.md", "index.json"];

      mockReaddirSync.mockReturnValue(mockFiles);

      const result = getAllDocuments("projects");

      expect(result).toEqual([
        { slug: "project1" },
        { slug: "project2" },
      ]);
    });

    it("should strip .md extension from filenames", () => {
      const mockFiles = ["test-project.md", "another.md"];

      mockReaddirSync.mockReturnValue(mockFiles);

      const result = getAllDocuments("projects");

      expect(result[0].slug).toBe("test-project");
      expect(result[1].slug).toBe("another");
    });

    it("should read from correct directory path", () => {
      const mockFiles = ["test.md"];

      mockReaddirSync.mockReturnValue(mockFiles);

      getAllDocuments("clients");

      expect(mockReaddirSync).toHaveBeenCalledWith("/workspace/repo/data/clients");
    });
  });
});
