import { handleInvalidInput } from './utils/helpers';

/**
 * Splits a string into an array of words using proper word boundary detection.
 * Handles emails, URLs, hyphenated words, and other edge cases.
 *
 * @example
 * words("Hello world!"); // ["Hello", "world"]
 * words("abc@gmail.com"); // ["abc@gmail.com"]
 * words("hello-world"); // ["hello-world"] (single hyphenated word)
 * words("hello -- world"); // ["hello", "world"] (double hyphen is punctuation)
 * words(""); // []
 * words(null); // []
 *
 * @param str - The input string.
 * @returns An array of words found in the string.
 */
export function words(str: unknown): string[] {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return [];
  
  // Improved regex: matches words with optional internal hyphens/apostrophes
  // but excludes punctuation-only sequences and handles email-like patterns
  return validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/gu) || [];
}


/**
 * Counts the number of words in a string with flexible options.
 * Uses proper word boundary detection and supports filtering rules.
 *
 * @example
 * countWords("Hello world!"); // 2
 * countWords("abc@gmail.com"); // 1
 * countWords("hello-world"); // 1
 * countWords("hello -- world"); // 2
 * countWords("123 numbers 456", { ignoreNumbers: true }); // 1
 * countWords("tiny big", { minLength: 4 }); // 1
 * countWords("", { defaultCount: -1 }); // -1
 *
 * @param input - The input string.
 * @param options - Optional settings.
 * @param options.ignoreNumbers - Exclude numeric words like "123"
 * @param options.minLength - Only count words above a certain length
 * @param options.caseSensitive - Default: false (normalize to lowercase)
 * @param options.defaultCount - Value to return for empty/null input
 * @returns The number of words in the string.
 */
export function countWords(
  input: unknown,
  options: {
    /**
     * Exclude numeric words like "123"
     * @default false
     */
    ignoreNumbers?: boolean;
    /**
     * Only count words above a certain length
     * @default 1
     */
    minLength?: number;
    /**
     * Default: false (normalize to lowercase)
     * @default false
     */
    caseSensitive?: boolean;
    /**
     * Value to return for empty/null input
     * @default 0
     */
    defaultCount?: number;
  } = {}
): number {
  const {
    ignoreNumbers = false,
    minLength = 1,
    caseSensitive = false,
    defaultCount = 0,
  } = options;

  if (typeof input !== "string" || !input.trim()) {
    return defaultCount;
  }

  // Normalize input
  let str = caseSensitive ? input : input.toLowerCase();

  // Extract words with proper boundary detection
  const allWords = str.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];

  // Apply filters
  const filtered = allWords.filter(word => {
    if (ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (word.length < minLength) return false;
    return true;
  });

  return filtered.length;
}


/**
 * Gets the most frequent words in a string, using the same rules as {@link countWords}.
 * Returns an array of `[word, count]` tuples sorted by frequency (highest first).
 *
 * @example
 * getMostFrequentWords("hello world hello test", { limit: 2 });
 * // [['hello', 2], ['world', 1]]
 *
 * @example
 * getMostFrequentWords("123 abc 456 abc", { ignoreNumbers: true });
 * // [['abc', 2]]
 *
 * @example
 * getMostFrequentWords("Tiny big tiny HUGE", { caseSensitive: true, limit: 3 });
 * // [['tiny', 2], ['big', 1], ['HUGE', 1]]
 *
 * @param str - The input string.
 * @param options - Options to control word detection and result limiting.
 * @param options.limit - Maximum number of results to return. Default: `10`.
 * @param options.ignoreNumbers - If true, excludes numeric-only words like `"123"`. Default: `false`.
 * @param options.minLength - Minimum word length required for inclusion. Default: `1`.
 * @param options.caseSensitive - If true, treats differently cased words as distinct (e.g., `"Word"` vs `"word"`). Default: `false`.
 * @returns An array of `[word, count]` tuples, sorted by frequency in descending order.
 */

export function getMostFrequentWords(
  str: unknown,
  options: { limit?: number } & Parameters<typeof countWords>[1] = {}
): [string, number][] {
  const { limit = 10, ...countOptions } = options;
  const validStr = handleInvalidInput(str);

  if (validStr.length === 0) return [];

  // Extract words using the same logic as countWords
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];

  const filteredWords = allWords.filter(word => {
    if (countOptions.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (countOptions.minLength && word.length < countOptions.minLength) return false;
    return true;
  });

  const frequencyMap = new Map<string, number>();
  filteredWords.forEach(word => {
    const finalWord = countOptions.caseSensitive ? word : word.toLowerCase();
    frequencyMap.set(finalWord, (frequencyMap.get(finalWord) || 0) + 1);
  });

  return Array.from(frequencyMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

/**
 * Gets a random word from a string, using the same rules as {@link countWords}.
 *
 * @example
 * getRandomWord("The quick brown fox jumps");
 * // "brown" (randomly chosen)
 *
 * @example
 * getRandomWord("123 456 abc", { ignoreNumbers: true });
 * // "abc"
 *
 * @example
 * getRandomWord("", { defaultWord: "n/a" });
 * // "n/a"
 *
 * @param str - The input string.
 * @param options - Options to control word detection and selection.
 * @param options.ignoreNumbers - If true, excludes numeric-only words like "123". Default: `false`.
 * @param options.minLength - Minimum word length required for inclusion. Default: `1`.
 * @param options.caseSensitive - If true, preserves original word casing. Otherwise, words are lowercased. Default: `false`.
 * @param options.defaultWord - Word to return if no valid word is found. Default: `""`.
 * @returns A random word from the string, or `defaultWord` if none found.
 */

export function getRandomWord(
  str: unknown,
  options: Parameters<typeof countWords>[1] & { defaultWord?: string } = {}
): string {
  const { defaultWord = "" } = options;
  const validStr = handleInvalidInput(str);

  if (validStr.length === 0) return defaultWord;

  // Extract words using the same regex as countWords
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];

  const filteredWords = allWords.filter(word => {
    if (options.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (options.minLength && word.length < options.minLength) return false;
    return true;
  });

  if (filteredWords.length === 0) return defaultWord;

  const randomIndex = Math.floor(Math.random() * filteredWords.length);
  return options.caseSensitive
    ? filteredWords[randomIndex]
    : filteredWords[randomIndex].toLowerCase();
}

/**
 * Gets detailed statistics about words in a string, using the same rules as {@link countWords}.
 * Returns counts, unique word stats, and word length analysis.
 *
 * @example
 * getWordStats("The quick brown fox");
 * // { total: 4, unique: 4, averageLength: 3.75, longest: 5, shortest: 3 }
 *
 * @example
 * getWordStats("123 456 abc", { ignoreNumbers: true });
 * // { total: 1, unique: 1, averageLength: 3, longest: 3, shortest: 3 }
 *
 * @example
 * getWordStats("Tiny big TINY", { caseSensitive: true });
 * // { total: 3, unique: 2, averageLength: 4, longest: 4, shortest: 3 }
 *
 * @param str - The input string.
 * @param options - Options to control word detection.
 * @param options.ignoreNumbers - If true, excludes numeric-only words like "123". Default: `false`.
 * @param options.minLength - Minimum word length required for inclusion. Default: `1`.
 * @param options.caseSensitive - If true, treats differently cased words as distinct (e.g., "Word" vs "word"). Default: `false`.
 * @returns An object containing:
 * - `total`: Total number of words after filtering.
 * - `unique`: Number of unique words.
 * - `averageLength`: Average word length (rounded to 2 decimals).
 * - `longest`: Length of the longest word.
 * - `shortest`: Length of the shortest word.
 */

export function getWordStats(
  str: unknown,
  options: Parameters<typeof countWords>[1] = {}
): { total: number; unique: number; averageLength: number; longest: number; shortest: number } {
  const validStr = handleInvalidInput(str);

  if (validStr.length === 0) {
    return { total: 0, unique: 0, averageLength: 0, longest: 0, shortest: 0 };
  }

  // Extract words using the same logic as countWords
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];

  const filteredWords = allWords.filter(word => {
    if (options.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (options.minLength && word.length < options.minLength) return false;
    return true;
  });

  if (filteredWords.length === 0) {
    return { total: 0, unique: 0, averageLength: 0, longest: 0, shortest: 0 };
  }

  const normalizedWords = options.caseSensitive
    ? filteredWords
    : filteredWords.map(w => w.toLowerCase());

  const uniqueWords = new Set(normalizedWords);
  const totalLength = filteredWords.reduce((sum, word) => sum + word.length, 0);
  const lengths = filteredWords.map(word => word.length);

  return {
    total: filteredWords.length,
    unique: uniqueWords.size,
    averageLength: Math.round((totalLength / filteredWords.length) * 100) / 100,
    longest: Math.max(...lengths),
    shortest: Math.min(...lengths),
  };
}



/**
 * Returns the first word from a string using proper word boundary detection.
 *
 * @example
 * firstWord("Hello world!"); // "Hello"
 * firstWord("abc@gmail.com test"); // "abc@gmail.com"
 * firstWord(""); // ""
 * firstWord(null); // ""
 *
 * @param str - The input string.
 * @returns The first word, or an empty string if no word is found.
 */
export function firstWord(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';
  
  const match = validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/u);
  return match ? match[0] : '';
}

/**
 * Returns the last word from a string using proper word boundary detection.
 *
 * @example
 * lastWord("Hello world!"); // "world"
 * lastWord("test abc@gmail.com"); // "abc@gmail.com"
 * lastWord(""); // ""
 * lastWord(null); // ""
 *
 * @param str - The input string.
 * @returns The last word, or an empty string if no word is found.
 */
export function lastWord(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';
  
  const matches = validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/gu) || [];
  return matches.length > 0 ? matches[matches.length - 1] : '';
}
/**
 * Truncates a string to a specified number of words.
 * Handles edge cases and configurable suffix.
 *
 * @example
 * truncateWords("Hello world this is me", 3); // "Hello world this..."
 * truncateWords("Hello", 3); // "Hello"
 * truncateWords("", 3); // ""
 * truncateWords(null, 3); // ""
 *
 * @param str - The input string.
 * @param count - The maximum number of words to keep.
 * @param suffix - The suffix to append when truncated (default: "...").
 * @returns The truncated string with suffix if truncated.
 * @throws {Error} If count is negative.
 */
export function truncateWords(
  str: unknown, 
  count: number, 
  suffix: string = "..."
): string {
  if (count < 0) {
    throw new Error('Word count must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix, '...');
  
  if (validStr.length === 0 || count === 0) return '';
  
  const wordsArr = validStr.split(/\s+/).filter(word => word.length > 0);
  
  return wordsArr.length > count
    ? wordsArr.slice(0, count).join(' ') + validSuffix
    : validStr;
}

/**
 * Extracts words that match a specific pattern or string.
 *
 * @example
 * extractWords("Hello123 world456 test", /\b[a-zA-Z]+\b/g); // ["Hello", "world", "test"]
 * extractWords("Price: $100, Quantity: 5", /\b\d+\b/g); // ["100", "5"]
 * extractWords("Hello world", "world"); // ["world"]
 * extractWords("No matches here", ""); // []
 * extractWords("", "world"); // []
 * extractWords("Hello world", 123); // []
 *
 * @param str - The input string.
 * @param pattern - Regular expression or string to match words.
 * @returns Array of matching words.
 */
export function extractWords(str: unknown, pattern: RegExp | string): string[] {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return [];

  if (!pattern) return [];

  let regex: RegExp;
  try {
    if (typeof pattern === "string") {
      if (pattern.trim().length === 0) return [];
      const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      regex = new RegExp(`\\b${escaped}\\b`, 'g');
    } else if (pattern instanceof RegExp) {
      regex = pattern;
    } else {
      return [];
    }
  } catch (e) {
    return [];
  }

  return validStr.match(regex) || [];
}


/**
 * Finds the first longest word in a string.
 *
 * @example
 * longestWord("The quick brown fox jumps"); // "quick"
 * longestWord("Hello"); // "Hello"
 * longestWord(""); // ""
 *
 * @param str - The input string.
 * @returns The longest word found.
 */
export function longestWord(str: unknown): string {
  const validStr = handleInvalidInput(str);
  const wordList = words(validStr);
  
  if (wordList.length === 0) return '';
  
  return wordList.reduce((longest, current) => 
    current.length > longest.length ? current : longest, '');
}

/**
 * Find the first shortest word in a string.
 *
 * @example
 * shortestWord("The quick brown fox jumps"); // "The"
 * shortestWord("Hello world"); // "world" (if considering word boundaries)
 * shortestWord(""); // ""
 *
 * @param str - The input string.
 * @returns The shortest word found.
 */
export function shortestWord(str: unknown): string {
  const validStr = handleInvalidInput(str);
  const wordList = words(validStr);
  
  if (wordList.length === 0) return '';
  
  return wordList.reduce((shortest, current) => 
    current.length < shortest.length || shortest === '' ? current : shortest, '');
}

/**
 * Returns words that are longer than a specified length.
 *
 * @example
 * wordsLongerThan("The quick brown fox jumps", 4);
 * // ["quick", "brown", "jumps"]
 *
 * wordsLongerThan("The quick brown fox jumps", 4, { limit: 2 });
 * // ["quick", "brown"]
 *
 * wordsLongerThan("The quick brown fox jumps jumps", 4, { allowDuplicates: false });
 * // ["quick", "brown", "jumps"]
 *
 * wordsLongerThan("Hi there!", 2, { ignoreCase: true, stripPunctuation: true });
 * // ["hi", "there"]
 *
 * wordsLongerThan("Hello, world! Hello again", 4, { allowDuplicates: false });
 * // ["Hello", "world", "again"]
 *
 * @param str - The input string.
 * @param minLength - Minimum word length to include.
 * @param options - Optional configuration object.
 * @param options.ignoreCase - If true, ignores case when filtering words. Default: false.
 * @param options.stripPunctuation - If true, removes punctuation from words. Default: false.
 * @param options.wordSplitter - Custom regex to split words. Default: /\s+/.
 * @param options.limit - Maximum number of results to return. Default: undefined (no limit).
 * @param options.allowDuplicates - If false, removes duplicate words from results. Default: true.
 * @returns Array of words longer than the specified length.
 * @throws {Error} If minLength is negative or limit is less than 1.
 */
export function wordsLongerThan(
  str: unknown,
  minLength: number,
  options: {
    /**
     * If true, ignores case when filtering words.
     * @default false
     */
    ignoreCase?: boolean;
    /**
     * If true, removes punctuation from words.
     * @default false
     */
    stripPunctuation?: boolean;
    /**
     * Custom regex to split words.
     * @default /\s+/g
     */
    wordSplitter?: RegExp;
    /**
     * Maximum number of results to return.
     * @default undefined (no limit)
     */
    limit?: number;
    /**
     * If false, removes duplicate words from results.
     * @default true
     */
    allowDuplicates?: boolean;
  } = {}
): string[] {
  if (minLength < 0) {
    throw new Error("Minimum length must be a non-negative number");
  }

  const {
    ignoreCase = false,
    stripPunctuation = false,
    wordSplitter = /\s+/,
    limit,
    allowDuplicates = true,
  } = options;

  if (limit !== undefined && limit < 1) {
    throw new Error("Limit must be a positive number");
  }

  const validStr = handleInvalidInput(str);
  let wordList = validStr.split(wordSplitter).filter(Boolean);

  if (stripPunctuation) {
    wordList = wordList.map((word) => word.replace(/[^\w]/g, ""));
  }

  if (ignoreCase) {
    wordList = wordList.map((word) => word.toLowerCase());
  }

  const filteredWords = wordList.filter((word) => word.length > minLength);

  const uniqueWords = allowDuplicates
    ? filteredWords
    : [...new Set(filteredWords)];

  if (limit !== undefined) {
    return uniqueWords.slice(0, limit);
  }

  return uniqueWords;
}

/**
 * Returns words that are shorter than a specified length.
 *
 * @example
 * wordsShorterThan("The quick brown fox jumps", 4);
 * // ["The", "fox"]
 *
 * wordsShorterThan("The quick brown fox jumps", 4, { limit: 1 });
 * // ["The"]
 *
 * wordsShorterThan("The quick brown fox jumps jumps", 4, { allowDuplicates: false });
 * // ["The", "fox"]
 *
 * wordsShorterThan("Hi there!", 5, { ignoreCase: true, stripPunctuation: true });
 * // ["hi"]
 *
 * wordsShorterThan("Hello, world! Hello again", 5, { allowDuplicates: false });
 * // ["Hello", "world", "again"]
 *
 * @param str - The input string.
 * @param maxLength - Maximum word length to include.
 * @param options - Optional configuration object.
 * @param options.ignoreCase - If true, ignores case when filtering words. Default: false.
 * @param options.stripPunctuation - If true, removes punctuation from words. Default: false.
 * @param options.wordSplitter - Custom regex to split words. Default: /\s+/.
 * @param options.limit - Maximum number of results to return. Default: undefined (no limit).
 * @param options.allowDuplicates - If false, removes duplicate words from results. Default: true.
 * @returns Array of words shorter than the specified length.
 * @throws {Error} If maxLength is negative or limit is less than 1.
 */
export function wordsShorterThan(
  str: unknown,
  maxLength: number,
  options: {
    /**
     * If true, ignores case when filtering words.
     * @default false
     */
    ignoreCase?: boolean;
    /**
     * If true, removes punctuation from words.
     * @default true
     */
    stripPunctuation?: boolean;
    /**
     * Custom regex to split words.
     * @default /\s+/
     */
    wordSplitter?: RegExp;
    /**
     * Maximum number of results to return.
     * @default undefined (no limit)
     */
    limit?: number;
    /**
     * If false, removes duplicate words from results.
     * @default true
     */
    allowDuplicates?: boolean;
  } = {}
): string[] {
  if (maxLength < 0) {
    throw new Error("Maximum length must be a non-negative number");
  }

  const {
    ignoreCase = false,
    stripPunctuation = false,
    wordSplitter = /\s+/,
    limit,
    allowDuplicates = true,
  } = options;

  if (limit !== undefined && limit < 1) {
    throw new Error("Limit must be a positive number");
  }

  const validStr = handleInvalidInput(str);
  let wordList = validStr.split(wordSplitter).filter(Boolean);

  if (stripPunctuation) {
    wordList = wordList.map((word) => word.replace(/[^\w]/g, ""));
  }

  if (ignoreCase) {
    wordList = wordList.map((word) => word.toLowerCase());
  }

  const filteredWords = wordList.filter((word) => word.length < maxLength);

  const uniqueWords = allowDuplicates
    ? filteredWords
    : [...new Set(filteredWords)];

  if (limit !== undefined) {
    return uniqueWords.slice(0, limit);
  }

  return uniqueWords;
}

/**
 * Returns the word at a specific position in the string.
 * Supports negative indices to count from the end of the word list.
 *
 * @example
 * wordAt("The quick brown fox", 1); // "quick"
 * wordAt("Hello world", 0); // "Hello"
 * wordAt("Hello world", -1); // "world"
 * wordAt("Hello", 5); // ""
 * wordAt("Hello", -5); // ""
 *
 * @param str - The input string.
 * @param index - Zero-based index of the word to retrieve. Negative indices count from the end.
 * @returns The word at the specified position, or empty string if not found.
 * @throws {Error} If index is out of bounds for the word list it will return an empty string.
 */
export function wordAt(str: unknown, index: number): string {
  const validStr = handleInvalidInput(str);
  const wordList = validStr.split(/\s+/).filter(Boolean);

  if (index >= 0) {
    return index < wordList.length ? wordList[index] : "";
  } else {
    const normalizedIndex = wordList.length + index;
    return normalizedIndex >= 0 && normalizedIndex < wordList.length
      ? wordList[normalizedIndex]
      : "";
  }
}


/**
 * Removes specific words from a string.
 *
 * @example
 * removeWords("The quick brown fox", ["the", "brown"]); // "quick fox"
 * removeWords("Hello world hello", "hello"); // "world"
 * removeWords("Test string"); // "Test string"
 * removeWords("Test string", []); // "Test string"
 * removeWords("", ["test"]); // ""
 *
 * @param str - The input string.
 * @param wordsToRemove - Array of words to remove (case-insensitive) or a single word as a string.
 * @returns String with specified words removed.
 * @throws {Error} If wordsToRemove is not a string or an array of strings.
 */
export function removeWords(
  str: unknown,
  wordsToRemove: string | string[] = []
): string {
  const validStr = handleInvalidInput(str);

  // Handle wordsToRemove as a single string
  let wordsToRemoveArray: string[] = [];
  if (typeof wordsToRemove === "string") {
    wordsToRemoveArray = [wordsToRemove];
  }
  // Handle wordsToRemove as an array
  else if (Array.isArray(wordsToRemove)) {
    wordsToRemoveArray = wordsToRemove;
  }
  // Throw error if wordsToRemove is neither string nor array
  else {
    throw new Error("wordsToRemove must be a string or an array of strings");
  }

  if (validStr.length === 0 || wordsToRemoveArray.length === 0) {
    return validStr;
  }

  const wordsToRemoveSet = new Set(
    wordsToRemoveArray.map((word) => word.toLowerCase())
  );

  return words(validStr)
    .filter((word) => !wordsToRemoveSet.has(word.toLowerCase()))
    .join(" ");
}

/**
 * Checks if a string contains a specific word.
 *
 * @example
 * containsWord("Hello world", "world"); // true
 * containsWord("Hello world", "test"); // false
 * containsWord("Hello", "hello"); // true (case-insensitive)
 *
 * @param str - The input string.
 * @param word - The word to search for.
 * @param caseSensitive - Whether the search should be case-sensitive (default: false).
 * @returns True if the word is found, false otherwise.
 */
export function containsWord(
  str: unknown, 
  word: string, 
  caseSensitive: boolean = false
): boolean {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0 || word.length === 0) return false;

  const searchStr = caseSensitive ? validStr : validStr.toLowerCase();
  const searchWord = caseSensitive ? word : word.toLowerCase();
  
  return words(searchStr).includes(searchWord);
}

/**
 * Returns the most frequent words in a string.
 *
 * @example
 * mostFrequentWords("hello world hello test world hello", 2); // [["hello", 3], ["world", 2]]
 * mostFrequentWords("a a a b b c", 1); // [["a", 3]]
 *
 * @param str - The input string.
 * @param limit - Maximum number of frequent words to return.
 * @returns Array of [word, count] tuples sorted by frequency.
 * @throws {Error} If limit is negative.
 */
export function mostFrequentWords(str: unknown, limit: number = 10): [string, number][] {
  if (limit < 0) {
    throw new Error('Limit must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const wordList = words(validStr.toLowerCase());
  const frequencyMap = new Map<string, number>();

  wordList.forEach(word => {
    frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
  });

  return Array.from(frequencyMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}