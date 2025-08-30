import { isValidString, handleInvalidInput } from "./utils/helpers";

/**
 * Checks if a string contains a given substring.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * contains("hello world", "world"); // true
 * contains("hello", "xyz"); // false
 * contains("", "test"); // false
 * contains(null, "test"); // false
 * contains("test", null); // false
 *
 * @param str - The input string to search within.
 * @param substring - The substring to search for.
 * @returns True if the substring exists, otherwise false.
 */
export function contains(str: unknown, substring: unknown): boolean {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  if (validSubstring.length === 0) return false;
  
  return validStr.includes(validSubstring);
}

/**
 * Checks if a string starts with the specified prefix.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * startsWith("hello world", "hello"); // true
 * startsWith("hello", "world"); // false
 * startsWith("", "test"); // false
 * startsWith(null, "test"); // false
 * startsWith("test", null); // false
 *
 * @param str - The input string.
 * @param prefix - The prefix to check.
 * @returns True if the string starts with prefix, otherwise false.
 */
export function startsWith(str: unknown, prefix: unknown): boolean {
  const validStr = handleInvalidInput(str);
  const validPrefix = handleInvalidInput(prefix);
  
  return validStr.startsWith(validPrefix);
}

/**
 * Checks if a string ends with the specified suffix.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * endsWith("hello world", "world"); // true
 * endsWith("hello", "world"); // false
 * endsWith("", "test"); // false
 * endsWith(null, "test"); // false
 * endsWith("test", null); // false
 *
 * @param str - The input string.
 * @param suffix - The suffix to check.
 * @returns True if the string ends with suffix, otherwise false.
 */
export function endsWith(str: unknown, suffix: unknown): boolean {
  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix);
  
  return validStr.endsWith(validSuffix);
}

/**
 * Counts the occurrences of a substring within a string.
 * Returns 0 if the substring is empty or either input is invalid.
 *
 * @example
 * countSubstring("banana", "a"); // 3
 * countSubstring("banana", "na"); // 2
 * countSubstring("banana", ""); // 0
 * countSubstring("", "a"); // 0
 * countSubstring(null, "a"); // 0
 *
 * @param str - The input string to search within.
 * @param substring - The substring to count occurrences of.
 * @returns The number of occurrences, or 0 if inputs are invalid.
 */
export function countSubstring(str: unknown, substring: unknown): number {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  if (validSubstring.length === 0) return 0;
  
  // Escape special regex characters to avoid errors
  const escapedSubstring = validSubstring.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const matches = validStr.match(new RegExp(escapedSubstring, 'g'));
  
  return matches ? matches.length : 0;
}

/**
 * Counts the number of characters in a string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * countCharacters("hello"); // 5
 * countCharacters(""); // 0
 * countCharacters(null); // 0
 *
 * @param str - The input string.
 * @returns The number of characters in the string.
 */
export function countCharacters(str: unknown): number {
  const validStr = handleInvalidInput(str);
  return validStr.length;
}

/**
 * Returns the index of the first occurrence of a substring.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * indexOf("hello world", "world"); // 6
 * indexOf("hello", "xyz"); // -1
 * indexOf("", "test"); // -1
 * indexOf(null, "test"); // -1
 * indexOf("test", null); // -1
 *
 * @param str - The input string.
 * @param substring - The substring to find.
 * @returns The index of the first occurrence, or -1 if not found.
 */
export function indexOf(str: unknown, substring: unknown): number {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  return validStr.indexOf(validSubstring);
}

/**
 * Returns the index of the last occurrence of a substring.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * lastIndexOf("banana", "a"); // 5
 * lastIndexOf("hello", "xyz"); // -1
 * lastIndexOf("", "test"); // -1
 * lastIndexOf(null, "test"); // -1
 * lastIndexOf("test", null); // -1
 *
 * @param str - The input string.
 * @param substring - The substring to find.
 * @returns The index of the last occurrence, or -1 if not found.
 */
export function lastIndexOf(str: unknown, substring: unknown): number {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  return validStr.lastIndexOf(validSubstring);
}

/**
 * Replaces the first occurrence of a substring with another string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * replace("foo bar foo", "foo", "baz"); // "baz bar foo"
 * replace("hello", "xyz", "test"); // "hello" (no change)
 * replace("", "foo", "bar"); // ""
 * replace(null, "foo", "bar"); // ""
 *
 * @param str - The input string.
 * @param search - The substring to replace.
 * @param replacement - The replacement string.
 * @returns The modified string with the first occurrence replaced.
 */
export function replace(
  str: unknown,
  search: unknown,
  replacement: unknown
): string {
  const validStr = handleInvalidInput(str);
  const validSearch = handleInvalidInput(search);
  const validReplacement = handleInvalidInput(replacement);

  if (validSearch.length === 0) return validStr;

  const index = validStr.indexOf(validSearch);
  if (index === -1) return validStr;

  return (
    validStr.substring(0, index) +
    validReplacement +
    validStr.substring(index + validSearch.length)
  );
}


/**
 * Replaces all occurrences of a substring with another string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * replaceAll("foo bar foo", "foo", "baz"); // "baz bar baz"
 * replaceAll("hello", "xyz", "test"); // "hello" (no change)
 * replaceAll("", "foo", "bar"); // ""
 * replaceAll(null, "foo", "bar"); // ""
 *
 * @param str - The input string.
 * @param search - The substring to replace.
 * @param replacement - The replacement string.
 * @returns The modified string.
 */
export function replaceAll(
  str: unknown,
  search: unknown,
  replacement: unknown
): string {
  const validStr = handleInvalidInput(str);
  const validSearch = handleInvalidInput(search);
  const validReplacement = handleInvalidInput(replacement);
  
  if (validSearch.length === 0) return validStr;
  
  return validStr.split(validSearch).join(validReplacement);
}

/**
 * Removes all occurrences of a substring from a string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * remove("foo bar foo", "foo"); // " bar "
 * remove("hello", "xyz"); // "hello" (no change)
 * remove("", "foo"); // ""
 * remove(null, "foo"); // ""
 *
 * @param str - The input string.
 * @param substring - The substring to remove.
 * @returns The modified string without the substring.
 */
export function remove(str: unknown, substring: unknown): string {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  if (validSubstring.length === 0) return validStr;
  
  // Escape special regex characters
  const escapedSubstring = validSubstring.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return validStr.replace(new RegExp(escapedSubstring, "g"), "");
}

/**
 * Converts a string into a URL-friendly slug.
 * Handles accents, special characters, emoji, and various edge cases.
 * Supports multiple languages and provides configurable behavior.
 *
 * @example
 * slugify("Hello World!"); // "hello-world"
 * slugify("café & résumé"); // "cafe-resume"
 * slugify("Hello——World"); // "hello-world" (handles multiple punctuation)
 * slugify("123 test!"); // "123-test"
 * slugify(""); // ""
 * slugify(null); // ""
 * 
 * // With options
 * slugify("Hello World", { replacement: '_' }); // "hello_world"
 * slugify("Hello World", { lower: false }); // "Hello-World"
 * slugify(" remove  extra  spaces ", { trim: false }); // "remove-extra-spaces"
 * slugify("The Quick Brown Fox", { removeWords: ['the'] }); // "quick-brown-fox"
 * slugify("NASA Mission iPhone", { preserveCase: ['NASA', 'iPhone'] }); // "nasa-mission-iphone"
 *
 * @param str - The input string to convert to slug.
 * @param options - Configuration options for slug generation.
 * @param options.replacement - The character to use as word separator. Defaults to '-'.
 * @param options.lower - Whether to convert the slug to lowercase. Defaults to true.
 * @param options.trim - Whether to trim leading/trailing spaces before processing. Defaults to true.
 * @param options.removeWords - Array of words to remove from the slug (case-insensitive).
 * @param options.preserveCase - Array of words to preserve original case (useful for acronyms like NASA, iPhone).
 * @returns The slugified string.
 */
export function slugify(
  str: unknown, 
  options: {
    /**
     * The character to use as word separator.
     * @default '-'
     */
    replacement?: string;
    /**
     * Whether to convert the slug to lowercase.
     * @default true
     */
    lower?: boolean;
    /**
     * Whether to trim leading/trailing spaces before processing.
     * @default true
     */
    trim?: boolean;
    /**
     * Array of words to remove from the slug (case-insensitive).
     * Useful for removing common words like "the", "and", etc.
     * @default []
     */
    removeWords?: string[];
    /**
     * Array of words to preserve original case.
     * Useful for acronyms and brand names like "NASA", "iPhone", "iOS".
     * @default []
     */
    preserveCase?: string[];
  } = {}
): string {
  const {
    replacement = '-',
    lower = true,
    trim = true,
    removeWords = [],
    preserveCase = []
  } = options;

  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';

  // Create a set for faster lookup
  const removeWordsSet = new Set(removeWords.map(word => word.toLowerCase()));
  const preserveCaseSet = new Set(preserveCase);

  let processed = validStr;

  // Apply trimming if enabled
  if (trim) {
    processed = processed.trim();
  }

  // Convert to lowercase if enabled (except for preserveCase words)
  if (lower) {
    processed = processed.replace(/\b\w+\b/g, (word) => {
      return preserveCaseSet.has(word) ? word : word.toLowerCase();
    });
  }

  // Handle accents and diacritics
  processed = processed
    .normalize('NFD') // Decompose accented characters
    .replace(/[\u0300-\u036f]/g, '') // Remove combining diacritical marks
    .replace(/[^\p{L}\p{N}\s]/gu, ' ') // Replace non-letters/numbers with spaces
    .replace(/\s+/g, ' ') // Collapse multiple spaces
    .trim();

  // Remove specified words
  if (removeWordsSet.size > 0) {
    processed = processed
      .split(' ')
      .filter(word => !removeWordsSet.has(word.toLowerCase()))
      .join(' ');
  }

  // Convert to slug format
  let slug = processed
    .replace(/\s+/g, replacement) // Replace spaces with replacement character
    .replace(new RegExp(`[${replacement}]+`, 'g'), replacement) // Collapse multiple replacements
    .replace(new RegExp(`^[${replacement}]+|[${replacement}]+$`, 'g'), ''); // Trim leading/trailing replacements

  // Ensure slug is not empty after processing
  if (slug.length === 0) {
    // Fallback for strings that become empty after processing
    slug = 'untitled';
  }

  // Additional cleanup for specific replacement characters
  if (replacement !== '-') {
    // Escape regex special characters in replacement for safe use in regex
    const escapedReplacement = replacement.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    slug = slug.replace(new RegExp(`[${escapedReplacement}]+`, 'g'), replacement);
  }

  return slug;
}

/**
 * Generates a strict, ASCII-only slug by aggressively removing non-URL-safe characters.
 *
 * @example
 * strictSlugify("café résumé"); // "cafe-resume"
 * strictSlugify("Hello 🌍 World"); // "hello-world"
 * strictSlugify("test@example.com"); // "testexamplecom"
 *
 * @param str - The input string.
 * @returns Strict ASCII-only slug.
 */
export function strictSlugify(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';

  return validStr
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
    .replace(/[^a-z0-9\s-]/g, '') // Remove non-ASCII characters
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100); // Limit length for safety
}

/**
 * Validates if a string is a valid slug format.
 *
 * @example
 * isValidSlug("hello-world"); // true
 * isValidSlug("hello--world"); // false (double hyphens)
 * isValidSlug("-hello-world-"); // false (leading/trailing hyphens)
 * isValidSlug("hello world"); // false (contains space)
 *
 * @param slug - The slug to validate.
 * @returns True if the slug is valid, false otherwise.
 */
export function isValidSlug(slug: unknown): boolean {
  const validSlug = handleInvalidInput(slug);
  
  if (validSlug.length === 0) return false;
  
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(validSlug);
}


/**
 * Generates a unique slug by appending a counter if the slug already exists.
 *
 * @example
 * uniqueSlug("hello", ["hello", "hello-1"]); // "hello-2"
 * uniqueSlug("test", []); // "test"
 * uniqueSlug("", []); // "untitled"
 *
 * @param baseSlug - The base slug to make unique.
 * @param existingSlugs - Array of existing slugs to check against.
 * @returns A unique slug.
 */
export function uniqueSlug(baseSlug: unknown, existingSlugs: string[] = []): string {
  let slug = handleInvalidInput(baseSlug);
  
  if (slug.length === 0) {
    slug = 'untitled';
  } else {
    slug = slugify(slug);
  }

  if (!existingSlugs.includes(slug)) {
    return slug;
  }

  let counter = 1;
  let uniqueSlug = '';

  do {
    uniqueSlug = `${slug}-${counter}`;
    counter++;
  } while (existingSlugs.includes(uniqueSlug));

  return uniqueSlug;
}


/**
 * Escapes special HTML characters into entities.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * escapeHTML("<div>Hello</div>"); // "&lt;div&gt;Hello&lt;/div&gt;"
 * escapeHTML('"test" & "example"'); // "&quot;test&quot; &amp; &quot;example&quot;"
 * escapeHTML(""); // ""
 * escapeHTML(null); // ""
 *
 * @param str - The input string.
 * @returns The escaped HTML string.
 */
export function escapeHTML(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';
  
  return validStr
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Unescapes HTML entities back into characters.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * unescapeHTML("&lt;div&gt;Hello&lt;/div&gt;"); // "<div>Hello</div>"
 * unescapeHTML("&quot;test&quot; &amp; &quot;example&quot;"); // '"test" & "example"'
 * unescapeHTML(""); // ""
 * unescapeHTML(null); // ""
 *
 * @param str - The escaped HTML string.
 * @returns The unescaped string.
 */
export function unescapeHTML(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';
  
  return validStr
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/");
}

/**
 * Removes all HTML tags from a string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * stripTags("<p>Hello <b>World</b></p>"); // "Hello World"
 * stripTags("<script>alert('test')</script>"); // "alert('test')"
 * stripTags(""); // ""
 * stripTags(null); // ""
 *
 * @param str - The input string containing HTML.
 * @returns The plain text string.
 */
export function stripTags(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';
  
  return validStr.replace(/<\/?[^>]+(>|$)/g, "");
}

/**
 * Inserts a substring at a specified position in a string.
 * Handles negative indices (counts from end) and edge cases.
 *
 * @example
 * insert("Hello", " world", 5); // "Hello world"
 * insert("Hello", " world", -1); // "Hell worldo"
 * insert("Hello", " world", 10); // "Hello world" (appends if index > length)
 * insert("", "test", 0); // "test"
 * insert(null, "test", 0); // "test"
 *
 * @param str - The input string.
 * @param substring - The substring to insert.
 * @param index - The position to insert at (negative counts from end).
 * @returns The modified string with substring inserted.
 */
export function insert(str: unknown, substring: unknown, index: number): string {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  
  if (validStr.length === 0) return validSubstring;
  if (validSubstring.length === 0) return validStr;
  
  let actualIndex = index;
  
  // Handle negative indices (count from end)
  if (index < 0) {
    actualIndex = Math.max(0, validStr.length + index);
  }
  
  // Clamp index to valid range
  actualIndex = Math.min(Math.max(0, actualIndex), validStr.length);
  
  return validStr.slice(0, actualIndex) + validSubstring + validStr.slice(actualIndex);
}

/**
 * Extracts a substring between two delimiters.
 *
 * @example
 * between("Hello [world]!", "[", "]"); // "world"
 * between("Hello world", "[", "]"); // ""
 * between("", "[", "]"); // ""
 * between(null, "[", "]"); // ""
 *
 * @param str - The input string.
 * @param start - The starting delimiter.
 * @param end - The ending delimiter.
 * @returns The substring between delimiters, or empty string if not found.
 */
export function between(str: unknown, start: unknown, end: unknown): string {
  const validStr = handleInvalidInput(str);
  const validStart = handleInvalidInput(start);
  const validEnd = handleInvalidInput(end);
  
  if (validStr.length === 0 || validStart.length === 0 || validEnd.length === 0) {
    return '';
  }
  
  const startIndex = validStr.indexOf(validStart);
  if (startIndex === -1) return '';
  
  const endIndex = validStr.indexOf(validEnd, startIndex + validStart.length);
  if (endIndex === -1) return '';
  
  return validStr.substring(startIndex + validStart.length, endIndex);
}

/**
 * Repeats a string a specified number of times.
 * Handles edge cases like negative repetitions, zero, and non-string inputs.
 *
 * @example
 * repeat("hello", 3); // "hellohellohello"
 * repeat("hello", 0); // ""
 * repeat(null, 3); // ""
 * repeat("hello", -1); // "" (throws error in development)
 *
 * @param str - The input string to repeat
 * @param times - Number of repetitions (must be non-negative integer)
 * @returns The repeated string, or empty string if input is invalid or times is 0
 * @throws {Error} If times is negative
 * @throws {Error} If times is not an integer
 */
export function repeat(str: unknown, times: number): string {
  if (times < 0) {
    throw new Error('Repetition count must be a non-negative number');
  }

  if (!Number.isInteger(times)) {
    throw new Error('Repetition count must be an integer');
  }

  const validStr = handleInvalidInput(str);
  
  if (times === 0) {
    return '';
  }

  return validStr.repeat(times);
}

