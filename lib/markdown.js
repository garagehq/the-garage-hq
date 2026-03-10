const parseMarkdown = (content) => {
  if (!content || typeof content !== 'string') {
    return { type: 'root', children: [] };
  }

  const lines = content.split('\n');
  const children = [];
  let currentHeading = null;
  let inCodeBlock = false;
  let codeBlockContent = [];
  let inBlockquote = false;
  let blockquoteContent = [];

  const flushCodeBlock = () => {
    if (codeBlockContent.length > 0) {
      children.push({
        type: 'code',
        value: codeBlockContent.join('\n'),
        language: codeBlockContent[0].match(/^```(\w+)/)?.[1] || 'text'
      });
      codeBlockContent = [];
    }
  };

  const flushBlockquote = () => {
    if (blockquoteContent.length > 0) {
      children.push({
        type: 'blockquote',
        value: blockquoteContent.join('\n')
      });
      blockquoteContent = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Handle code block toggles
    if (line.match(/^```/)) {
      if (!inCodeBlock) {
        flushCodeBlock();
        flushBlockquote();
        inCodeBlock = true;
        codeBlockContent.push(line);
      } else {
        codeBlockContent.push(line);
        inCodeBlock = false;
        flushCodeBlock();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBlockContent.push(line);
      continue;
    }

    // Handle blockquotes
    const blockquoteMatch = line.match(/^>\s?(.*)$/);
    if (blockquoteMatch) {
      if (!inBlockquote) {
        flushCodeBlock();
        inBlockquote = true;
      }
      blockquoteContent.push(blockquoteMatch[1]);
      continue;
    } else {
      flushBlockquote();
      inBlockquote = false;
    }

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

    // Check for unordered list items
    const unorderedListMatch = line.match(/^\s*[-*+]\s+(.+)$/);
    if (unorderedListMatch) {
      children.push({
        type: 'list',
        ordered: false,
        items: [unorderedListMatch[1]]
      });
      // Collect consecutive list items
      let j = i + 1;
      while (j < lines.length) {
        const nextLine = lines[j];
        const nextListMatch = nextLine.match(/^\s*[-*+]\s+(.+)$/);
        if (nextListMatch) {
          children[children.length - 1].items.push(nextListMatch[1]);
          j++;
        } else if (nextLine.trim() === '') {
          j++;
        } else {
          break;
        }
      }
      i = j - 1;
      continue;
    }

    // Check for ordered list items
    const orderedListMatch = line.match(/^\s*\d+\.\s+(.+)$/);
    if (orderedListMatch) {
      children.push({
        type: 'list',
        ordered: true,
        items: [orderedListMatch[1]]
      });
      // Collect consecutive list items
      let j = i + 1;
      while (j < lines.length) {
        const nextLine = lines[j];
        const nextOrderedListMatch = nextLine.match(/^\s*\d+\.\s+(.+)$/);
        if (nextOrderedListMatch) {
          children[children.length - 1].items.push(nextOrderedListMatch[1]);
          j++;
        } else if (nextLine.trim() === '') {
          j++;
        } else {
          break;
        }
      }
      i = j - 1;
      continue;
    }

    // Check for paragraph (non-empty, non-heading line)
    if (line.trim()) {
      children.push({
        type: 'paragraph',
        value: line.trim(),
        children: [{ type: 'text', value: line.trim() }]
      });
    }
  }

  // Flush any remaining code block or blockquote
  flushCodeBlock();
  flushBlockquote();

  return {
    type: 'root',
    children: children
  };
};

module.exports = { parseMarkdown };
