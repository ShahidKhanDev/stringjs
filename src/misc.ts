import { handleInvalidInput, isValidString } from './utils/helpers';

/**
 * Generates a random alphanumeric string of specified length.
 * Handles invalid length inputs and edge cases.
 *
 * @example
 * randomString(8); // "A8hJk2Lm"
 * randomString(0); // ""
 * randomString(-5); // "" (throws error in development)
 *
 * @param length - The desired length of the string (must be non-negative integer).
 * @returns A random string containing letters and numbers.
 * @throws {Error} If length is negative or not an integer.
 */
export function randomString(length: number): string {
  if (length < 0) {
    throw new Error('Length must be a non-negative number');
  }

  if (!Number.isInteger(length)) {
    throw new Error('Length must be an integer');
  }

  if (length === 0) return '';

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  return Array.from(randomValues, (value) => 
    chars.charAt(value % chars.length)
  ).join('');
}

/**
 * Computes a 32-bit integer hash code for a string (similar to Java's hashCode).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * hashCode("Hello"); // 69609650
 * hashCode(""); // 0
 * hashCode(null); // 0
 *
 * @param str - The input string.
 * @returns The hash code of the string, or 0 for invalid inputs.
 */
export function hashCode(str: unknown): number {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return 0;

  let hash = 0;
  for (let i = 0; i < validStr.length; i++) {
    const char = validStr.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash;
}

/**
 * Converts a string into an array of individual characters.
 * Handles null/undefined inputs and non-string values.
 * Properly handles Unicode characters and emoji.
 *
 * @example
 * toCharArray("Hi"); // ["H", "i"]
 * toCharArray("Hello 👋"); // ["H", "e", "l", "l", "o", " ", "👋"]
 * toCharArray(null); // []
 *
 * @param str - The input string.
 * @returns An array of characters, or empty array for invalid inputs.
 */
export function toCharArray(str: unknown): string[] {
  const validStr = handleInvalidInput(str);
  return Array.from(validStr);
}

/**
 * Removes accents/diacritics from a string.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * removeAccents("café résumé"); // "cafe resume"
 * removeAccents("naïve façade"); // "naive facade"
 * removeAccents(null); // ""
 *
 * @param str - The input string.
 * @returns The normalized string without accents, or empty string for invalid inputs.
 */
export function removeAccents(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';

  return validStr
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Converts a string to ASCII-safe characters by removing accents and non-ASCII symbols.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * toAscii("Curaçao €"); // "Curacao "
 * toAscii("café résumé"); // "cafe resume"
 * toAscii(null); // ""
 *
 * @param str - The input string.
 * @returns ASCII-safe string, or empty string for invalid inputs.
 */
export function toAscii(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';

  return removeAccents(validStr)
    .replace(/[^\x00-\x7F]/g, '') // Remove non-ASCII characters
    .replace(/\s+/g, ' ') // Normalize spaces
    .trim();
}

/**
 * Converts a Unicode character code to its corresponding character.
 * Handles invalid code points and edge cases.
 *
 * @example
 * fromCharCode(65); // "A"
 * fromCharCode(9731); // "☃"
 * fromCharCode(NaN); // "" (throws error in development)
 *
 * @param code - The Unicode character code (must be valid code point).
 * @returns The character represented by the code.
 * @throws {Error} If code is not a valid number or code point.
 */
export function fromCharCode(code: number): string {
  if (typeof code !== 'number' || !Number.isFinite(code)) {
    throw new Error('Code must be a finite number');
  }

  if (code < 0 || code > 0x10FFFF) {
    throw new Error('Code must be a valid Unicode code point (0-0x10FFFF)');
  }

  // Handle code points beyond BMP (Basic Multilingual Plane)
  if (code <= 0xFFFF) {
    return String.fromCharCode(code);
  }

  // For code points beyond BMP, use surrogate pairs
  code -= 0x10000;
  const highSurrogate = 0xD800 + (code >> 10);
  const lowSurrogate = 0xDC00 + (code & 0x3FF);
  return String.fromCharCode(highSurrogate, lowSurrogate);
}

/**
 * Converts a string to a URL-friendly slug.
 * Handles accents, special characters, and various edge cases.
 *
 * @example
 * toSlug("Hello World!"); // "hello-world"
 * toSlug("café & résumé"); // "cafe-and-resume"
 * toSlug(null); // ""
 *
 * @param str - The input string.
 * @returns URL-friendly slug.
 */
export function toSlug(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  if (validStr.length === 0) return '';

  return toAscii(validStr)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric with hyphens
    .replace(/^-+|-+$/g, '') // Trim leading/trailing hyphens
    .replace(/-+/g, '-'); // Collapse multiple hyphens
}


/**
 * Reverses a string while properly handling Unicode characters and emoji.
 *
 * @example
 * reverse("hello"); // "olleh"
 * reverse("Hello 👋 World"); // "dlroW 👋 olleH"
 * reverse(null); // ""
 *
 * @param str - The input string.
 * @returns Reversed string.
 */
export function reverse(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return Array.from(validStr).reverse().join('');
}