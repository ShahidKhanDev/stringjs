import { isValidString, handleInvalidInput } from './utils/helpers';

/**
 * Removes whitespace from both ends of a string.
 * Handles null/undefined inputs and non-string values gracefully.
 *
 * @example
 * trim("  hello  "); // "hello"
 * trim(null); // ""
 * trim(123); // ""
 *
 * @param str - The input string to trim
 * @returns The trimmed string, or empty string if input is invalid
 */
export function trim(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.trim();
}

/**
 * Removes whitespace from the start (left side) of a string.
 * Handles null/undefined inputs and non-string values gracefully.
 *
 * @example
 * trimLeft("  hello  "); // "hello  "
 * trimLeft(null); // ""
 * trimLeft(123); // ""
 *
 * @param str - The input string to left-trim
 * @returns The left-trimmed string, or empty string if input is invalid
 */
export function trimLeft(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.trimStart();
}

/**
 * Removes whitespace from the end (right side) of a string.
 * Handles null/undefined inputs and non-string values gracefully.
 *
 * @example
 * trimRight("  hello  "); // "  hello"
 * trimRight(null); // ""
 * trimRight(123); // ""
 *
 * @param str - The input string to right-trim
 * @returns The right-trimmed string, or empty string if input is invalid
 */
export function trimRight(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.trimEnd();
}

/**
 * Pads the start of a string until it reaches the specified length.
 * Handles edge cases like negative length, invalid characters, and non-string inputs.
 *
 * @example
 * padStart("hello", 8); // "   hello"
 * padStart("hello", 8, "*"); // "***hello"
 * padStart("hello", 3); // "hello" (no truncation)
 * padStart(null, 5); // "     "
 *
 * @param str - The input string to pad
 * @param length - Desired final length of the string (must be non-negative)
 * @param char - Character used for padding (uses first character if string is provided)
 * @returns The padded string, or padding characters if input is invalid
 * @throws {Error} If length is negative
 */
export function padStart(
  str: unknown,
  length: number,
  char: string = " "
): string {
  if (length < 0) {
    throw new Error('Length must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : ' ';
  
  return validStr.padStart(length, paddingChar);
}

/**
 * Pads the end of a string until it reaches the specified length.
 * Handles edge cases like negative length, invalid characters, and non-string inputs.
 *
 * @example
 * padEnd("hello", 8); // "hello   "
 * padEnd("hello", 8, "*"); // "hello***"
 * padEnd("hello", 3); // "hello" (no truncation)
 * padEnd(null, 5); // "     "
 *
 * @param str - The input string to pad
 * @param length - Desired final length of the string (must be non-negative)
 * @param char - Character used for padding (uses first character if string is provided)
 * @returns The padded string, or padding characters if input is invalid
 * @throws {Error} If length is negative
 */
export function padEnd(
  str: unknown,
  length: number,
  char: string = " "
): string {
  if (length < 0) {
    throw new Error('Length must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : ' ';
  
  return validStr.padEnd(length, paddingChar);
}


/**
 * Truncates a string to a given length and appends a suffix if needed.
 * Handles edge cases like negative length, empty suffix, and non-string inputs.
 *
 * @example
 * truncate("hello world", 5); // "hello..."
 * truncate("hello world", 5, "!"); // "hello!"
 * truncate("hello", 10); // "hello" (no truncation needed)
 * truncate(null, 5); // "..."
 * truncate("hello", -5); // "..." (throws error)
 *
 * @param str - The input string to truncate
 * @param length - Maximum length of the truncated string (must be non-negative)
 * @param suffix - String to append if truncation occurs (defaults to "...")
 * @returns The truncated string with suffix if applied
 * @throws {Error} If length is negative
 */
export function truncate(
  str: unknown,
  length: number,
  suffix: string = "..."
): string {
  if (length < 0) {
    throw new Error('Length must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix, '...');

  if (validStr.length <= length) {
    return validStr;
  }

  // Calculate available length for the actual string (after subtracting suffix length)
  const availableLength = Math.max(0, length - validSuffix.length);
  
  return validStr.slice(0, availableLength) + validSuffix;
}


/**
 * Centers a string within a given total length by padding both sides with a specified character.
 *
 * @example
 * padCenter("hello", 9); // "  hello  "
 * padCenter("hello", 9, "*"); // "**hello**"
 * padCenter("hello", 8); // " hello  " (uneven padding)
 *
* @param str - The input value to be converted to a string and centered
 * @param length - The total length of the resulting padded string
 * @param char - The character used for padding (defaults to a space)
 * @returns The input string centered and padded to the specified length
 */
export function padCenter(
  str: unknown,
  length: number,
  char: string = " "
): string {
  if (length < 0) {
    throw new Error('Length must be a non-negative number');
  }

  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : ' ';

  if (validStr.length >= length) {
    return validStr;
  }

  const totalPadding = length - validStr.length;
  const leftPadding = Math.floor(totalPadding / 2);
  const rightPadding = totalPadding - leftPadding;

  return paddingChar.repeat(leftPadding) + validStr + paddingChar.repeat(rightPadding);
}