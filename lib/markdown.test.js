const { parseMarkdown } = require('./markdown');

describe('parseMarkdown', () => {
  it('should return a markdown AST for valid input', () => {
    const text = '# Hello World\n\nThis is a test.';
    const result = parseMarkdown(text);
    expect(result).toBeDefined();
    expect(result.type).toBe('root');
  });

  it('should extract title from heading', () => {
    const text = '# My Title\n\nContent here';
    const result = parseMarkdown(text);
    expect(result.children[0].value).toBe('My Title');
  });

  it('should handle empty input', () => {
    const result = parseMarkdown('');
    expect(result).toBeDefined();
  });

  it('should handle multiple headings', () => {
    const text = '# Title 1\n\n# Title 2';
    const result = parseMarkdown(text);
    const headings = result.children.filter(child => child.type === 'heading');
    expect(headings.length).toBe(2);
  });
});
