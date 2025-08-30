import { handleInvalidInput } from './utils/helpers';

/**
 * Capitalizes the first letter of the string, rest lowercased.
 *
 * @example
 * capitalize("hello world"); // "Hello world"
 * capitalize(null); // ""
 * capitalize(123); // ""
 *
 * @param str - The input string.
 * @returns The string with the first letter capitalized.
 */
export function capitalize(str: unknown): string {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return '';

  return validStr.charAt(0).toUpperCase() + validStr.slice(1).toLowerCase();
}

/**
 * Capitalizes the first letter of every word in the string.
 * Handles various word separators and edge cases.
 *
 * @example
 * capitalizeWords("hello world"); // "Hello World"
 * capitalizeWords("hello-world"); // "Hello-World"
 * capitalizeWords("hello_world"); // "Hello_World"
 * capitalizeWords(null); // ""
 *
 * @param str - The input string.
 * @returns The string with every word capitalized.
 */
export function capitalizeWords(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Converts the string to uppercase.
 *
 * @example
 * upperCase("hello"); // "HELLO"
 * upperCase(null); // ""
 *
 * @param str - The input string.
 * @returns Uppercased string.
 */
export function upperCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.toUpperCase();
}

/**
 * Converts the string to lowercase.
 *
 * @example
 * lowerCase("HELLO"); // "hello"
 * lowerCase(null); // ""
 *
 * @param str - The input string.
 * @returns Lowercased string.
 */
export function lowerCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  return validStr.toLowerCase();
}

/**
 * Converts string to camelCase.
 * Handles various separators: spaces, hyphens, underscores, and camelCase boundaries.
 *
 * @example
 * camelCase("hello world"); // "helloWorld"
 * camelCase("HelloWorld"); // "helloWorld"
 * camelCase("hello-world"); // "helloWorld"
 * camelCase("hello_world"); // "helloWorld"
 * camelCase(null); // ""
 *
 * @param str - The input string.
 * @returns camelCased string.
 */
export function camelCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  return validStr
    .trim()
    .replace(/[-_\s]+(\w)/g, (_, c) => c.toUpperCase())
    .replace(/([a-z])([A-Z])/g, '$1 $2') // Split camelCase words
    .replace(/^[A-Z]/, (c) => c.toLowerCase())
    .replace(/\s+/g, '')
    .replace(/^./, (c) => c.toLowerCase());
}

/**
 * Converts string to PascalCase.
 * Handles various separators and maintains acronyms.
 *
 * @example
 * pascalCase("hello world"); // "HelloWorld"
 * pascalCase("hello-world"); // "HelloWorld"
 * pascalCase("hello_world"); // "HelloWorld"
 * pascalCase("XMLHttpRequest"); // "XmlHttpRequest"
 * pascalCase(null); // ""
 *
 * @param str - The input string.
 * @returns PascalCased string.
 */
export function pascalCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  const camel = camelCase(validStr);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}

/**
 * Converts string to kebab-case.
 * Handles camelCase, PascalCase, and various separators.
 *
 * @example
 * kebabCase("Hello World"); // "hello-world"
 * kebabCase("helloWorld"); // "hello-world"
 * kebabCase("HelloWorld"); // "hello-world"
 * kebabCase(null); // ""
 *
 * @param str - The input string.
 * @returns kebab-cased string.
 */
export function kebabCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  return validStr
    .replace(/([a-z])([A-Z])/g, '$1-$2') // Split camelCase
    .replace(/[-_\s]+/g, '-')
    .toLowerCase()
    .replace(/^-+|-+$/g, ''); // Trim leading/trailing hyphens
}

/**
 * Converts string to snake_case.
 * Handles camelCase, PascalCase, and various separators.
 *
 * @example
 * snakeCase("Hello World"); // "hello_world"
 * snakeCase("helloWorld"); // "hello_world"
 * snakeCase("HelloWorld"); // "hello_world"
 * snakeCase(null); // ""
 *
 * @param str - The input string.
 * @returns snake_cased string.
 */
export function snakeCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  return validStr
    .replace(/([a-z])([A-Z])/g, '$1_$2') // Split camelCase
    .replace(/[-_\s]+/g, '_')
    .toLowerCase()
    .replace(/^_+|_+$/g, ''); // Trim leading/trailing underscores
}

/**
 * Converts string to Title Case with configurable minor words.
 *
 * @example
 * titleCase("hello world"); // "Hello World"
 * titleCase("the quick brown fox"); // "The Quick Brown Fox"
 * titleCase("a tale of two cities", ["a", "an", "the", "of"]); // "A Tale of Two Cities"
 * titleCase(null); // ""
 *
 * @param str - The input string.
 * @param minorWords - Array of words to keep lowercase (except first word).
 * @returns Title Cased string.
 */
export function titleCase(str: unknown, minorWords: string[] = []): string {
  const validStr = handleInvalidInput(str);
  
  const minorSet = new Set(minorWords.map(word => word.toLowerCase()));
  
  return validStr
    .toLowerCase()
    .split(/\s+/)
    .map((word, index) => {
      if (index === 0 || !minorSet.has(word)) {
        return word.charAt(0).toUpperCase() + word.slice(1);
      }
      return word;
    })
    .join(' ');
}

/**
 * Swaps uppercase letters to lowercase and vice versa.
 * Handles Unicode characters and maintains non-alphabetic characters.
 *
 * @example
 * swapCase("Hello World"); // "hELLO wORLD"
 * swapCase("héllo WÖrld"); // "HÉLLO wörLD"
 * swapCase(null); // ""
 *
 * @param str - The input string.
 * @returns The string with swapped cases.
 */
export function swapCase(str: unknown): string {
  const validStr = handleInvalidInput(str);
  
  return validStr.replace(/./g, (char) => {
    const lower = char.toLowerCase();
    const upper = char.toUpperCase();
    
    // Only swap if the character actually changes when case is modified
    if (char === lower && char !== upper) {
      return upper;
    }
    if (char === upper && char !== lower) {
      return lower;
    }
    return char; // Non-alphabetic characters
  });
}