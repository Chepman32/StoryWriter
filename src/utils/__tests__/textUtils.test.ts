/**
 * Text Utils Tests
 */

import {
  countWords,
  countCharacters,
  countSentences,
  countParagraphs,
  estimateReadingTime,
  truncateText,
  capitalizeFirstLetter,
  toTitleCase,
  removeExtraSpaces,
  findAndReplace,
  extractExcerpt,
} from '../textUtils';

describe('textUtils', () => {
  describe('countWords', () => {
    it('should count words correctly', () => {
      expect(countWords('Hello world')).toBe(2);
      expect(countWords('One two three four five')).toBe(5);
      expect(countWords('')).toBe(0);
      expect(countWords('   ')).toBe(0);
    });

    it('should handle multiple spaces', () => {
      expect(countWords('Hello    world')).toBe(2);
      expect(countWords('  Word  with  spaces  ')).toBe(3);
    });
  });

  describe('countCharacters', () => {
    it('should count characters including spaces', () => {
      expect(countCharacters('Hello world', true)).toBe(11);
    });

    it('should count characters excluding spaces', () => {
      expect(countCharacters('Hello world', false)).toBe(10);
    });

    it('should handle empty strings', () => {
      expect(countCharacters('', true)).toBe(0);
    });
  });

  describe('countSentences', () => {
    it('should count sentences correctly', () => {
      expect(countSentences('Hello world. How are you?')).toBe(2);
      expect(countSentences('One! Two? Three.')).toBe(3);
    });

    it('should handle empty strings', () => {
      expect(countSentences('')).toBe(0);
    });
  });

  describe('countParagraphs', () => {
    it('should count paragraphs correctly', () => {
      const text = 'First paragraph.\n\nSecond paragraph.\n\nThird paragraph.';
      expect(countParagraphs(text)).toBe(3);
    });

    it('should handle single paragraph', () => {
      expect(countParagraphs('Just one paragraph')).toBe(1);
    });
  });

  describe('estimateReadingTime', () => {
    it('should estimate reading time correctly', () => {
      const text = 'word '.repeat(500); // 500 words
      expect(estimateReadingTime(text, 250)).toBe(2); // 2 minutes at 250 wpm
    });

    it('should handle empty text', () => {
      expect(estimateReadingTime('')).toBe(0);
    });
  });

  describe('truncateText', () => {
    it('should truncate long text', () => {
      const text = 'This is a very long text that needs to be truncated';
      expect(truncateText(text, 20)).toBe('This is a very lo...');
    });

    it('should not truncate short text', () => {
      const text = 'Short text';
      expect(truncateText(text, 20)).toBe('Short text');
    });
  });

  describe('capitalizeFirstLetter', () => {
    it('should capitalize first letter', () => {
      expect(capitalizeFirstLetter('hello')).toBe('Hello');
      expect(capitalizeFirstLetter('WORLD')).toBe('WORLD');
    });

    it('should handle empty strings', () => {
      expect(capitalizeFirstLetter('')).toBe('');
    });
  });

  describe('toTitleCase', () => {
    it('should convert to title case', () => {
      expect(toTitleCase('hello world')).toBe('Hello World');
      expect(toTitleCase('the quick brown fox')).toBe('The Quick Brown Fox');
    });
  });

  describe('removeExtraSpaces', () => {
    it('should remove extra spaces', () => {
      expect(removeExtraSpaces('Hello    world')).toBe('Hello world');
      expect(removeExtraSpaces('  Trim  me  ')).toBe('Trim me');
    });
  });

  describe('findAndReplace', () => {
    it('should find and replace text', () => {
      expect(findAndReplace('Hello world', 'world', 'there')).toBe('Hello there');
    });

    it('should handle case insensitive', () => {
      expect(findAndReplace('Hello World', 'world', 'there', true)).toBe('Hello there');
    });
  });

  describe('extractExcerpt', () => {
    it('should extract excerpt', () => {
      const text = 'word '.repeat(100);
      const excerpt = extractExcerpt(text, 10);
      expect(countWords(excerpt)).toBeLessThanOrEqual(11); // 10 words + ellipsis
    });

    it('should not add ellipsis for short text', () => {
      const text = 'word '.repeat(5);
      const excerpt = extractExcerpt(text, 10);
      expect(excerpt).not.toContain('...');
    });
  });
});
