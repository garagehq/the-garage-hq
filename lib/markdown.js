const parseMarkdown = (content) => {
  if (!content || typeof content !== 'string') {
    return { type: 'root', children: [] };
  }

  const lines = content.split('\n');
  const children = [];
  let currentHeading = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Check for heading
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      children.push({
        type: 'heading',
        level: level,
        value: text,
        children: [{ type: 'text', value: text }]
      });
      currentHeading = { level, text };
      continue;
    }

    // Check for paragraph (non-empty, non-heading line)
    if (line.trim() && !line.startsWith('#')) {
      children.push({
        type: 'paragraph',
        value: line.trim(),
        children: [{ type: 'text', value: line.trim() }]
      });
    }
  }

  return {
    type: 'root',
    children: children
  };
};

module.exports = { parseMarkdown };
