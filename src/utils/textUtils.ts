/**
 * Text Utility Functions
 */

export const countWords = (text: string): number => {
  if (!text || text.trim().length === 0) {
    return 0;
  }

  const words = text
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .filter(word => word.length > 0);

  return words.length;
};

export const countCharacters = (text: string, includeSpaces: boolean = true): number => {
  if (!text) {
    return 0;
  }

  if (includeSpaces) {
    return text.length;
  }

  return text.replace(/\s/g, '').length;
};

export const countSentences = (text: string): number => {
  if (!text || text.trim().length === 0) {
    return 0;
  }

  // Split by sentence-ending punctuation followed by space or end
  const sentences = text.split(/[.!?]+\s+|[.!?]+$/);
  return sentences.filter(s => s.trim().length > 0).length;
};

export const countParagraphs = (text: string): number => {
  if (!text || text.trim().length === 0) {
    return 0;
  }

  const paragraphs = text.split(/\n\s*\n/);
  return paragraphs.filter(p => p.trim().length > 0).length;
};

export const estimateReadingTime = (text: string, wordsPerMinute: number = 250): number => {
  const words = countWords(text);
  return Math.ceil(words / wordsPerMinute);
};

export const truncateText = (text: string, maxLength: number, ellipsis: string = '...'): string => {
  if (text.length <= maxLength) {
    return text;
  }

  return text.substring(0, maxLength - ellipsis.length) + ellipsis;
};

export const highlightText = (
  text: string,
  query: string,
): Array<{text: string; highlight: boolean}> => {
  if (!query || !text) {
    return [{text, highlight: false}];
  }

  const parts: Array<{text: string; highlight: boolean}> = [];
  const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
  const matches = text.split(regex);

  matches.forEach(part => {
    if (part.toLowerCase() === query.toLowerCase()) {
      parts.push({text: part, highlight: true});
    } else if (part) {
      parts.push({text: part, highlight: false});
    }
  });

  return parts;
};

export const escapeRegExp = (string: string): string => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

export const capitalizeFirstLetter = (text: string): string => {
  if (!text) {
    return '';
  }
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const toTitleCase = (text: string): string => {
  if (!text) {
    return '';
  }

  return text
    .toLowerCase()
    .split(' ')
    .map(word => capitalizeFirstLetter(word))
    .join(' ');
};

export const removeExtraSpaces = (text: string): string => {
  return text.replace(/\s+/g, ' ').trim();
};

export const normalizeLineBreaks = (text: string): string => {
  // Convert all line breaks to \n
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
};

export const indentText = (text: string, spaces: number = 2): string => {
  const indent = ' '.repeat(spaces);
  return text
    .split('\n')
    .map(line => indent + line)
    .join('\n');
};

export const removeIndentation = (text: string): string => {
  return text
    .split('\n')
    .map(line => line.trimStart())
    .join('\n');
};

export const findAndReplace = (
  text: string,
  find: string,
  replace: string,
  caseInsensitive: boolean = false,
): string => {
  const flags = caseInsensitive ? 'gi' : 'g';
  const regex = new RegExp(escapeRegExp(find), flags);
  return text.replace(regex, replace);
};

export const extractExcerpt = (text: string, maxWords: number = 50): string => {
  const words = text.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return text;
  }

  return words.slice(0, maxWords).join(' ') + '...';
};
