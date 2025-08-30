import { handleInvalidInput, isValidString } from './utils/helpers';

/**
 * Checks if a string is empty (after trimming whitespace).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isEmpty(""); // true
 * isEmpty("   "); // true
 * isEmpty("hello"); // false
 * isEmpty(null); // true
 *
 * @param str - The string to check.
 * @returns True if the string is empty, false otherwise.
 */
export function isEmpty(str: unknown): boolean {
  if (!isValidString(str)) return true;
  return str.trim().length === 0;
}

/**
 * Checks if a string is not empty (after trimming whitespace).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isNotEmpty(""); // false
 * isNotEmpty("   "); // false
 * isNotEmpty("hello"); // true
 * isNotEmpty(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is not empty, false otherwise.
 */
export function isNotEmpty(str: unknown): boolean {
  return !isEmpty(str);
}

/**
 * Checks if a string contains only alphabetic characters (A–Z, a–z).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isAlpha("abc"); // true
 * isAlpha("ABC"); // true
 * isAlpha("abc123"); // false
 * isAlpha(""); // false
 * isAlpha(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is alphabetic, false otherwise.
 */
export function isAlpha(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[A-Za-z]+$/.test(str);
}

/**
 * Checks if a string contains only numeric digits (0–9).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isNumeric("123"); // true
 * isNumeric("12.3"); // false
 * isNumeric("-123"); // false
 * isNumeric(""); // false
 * isNumeric(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is numeric, false otherwise.
 */
export function isNumeric(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9]+$/.test(str);
}

/**
 * Checks if a string contains only alphanumeric characters (A–Z, a–z, 0–9).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isAlphaNumeric("abc123"); // true
 * isAlphaNumeric("abc_123"); // false
 * isAlphaNumeric(""); // false
 * isAlphaNumeric(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is alphanumeric, false otherwise.
 */
export function isAlphaNumeric(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[A-Za-z0-9]+$/.test(str);
}

/**
 * Checks if a string is entirely uppercase.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isUpperCase("HELLO"); // true
 * isUpperCase("Hello"); // false
 * isUpperCase("123"); // true (no letters to compare)
 * isUpperCase(""); // false
 * isUpperCase(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is uppercase, false otherwise.
 */
export function isUpperCase(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return str === str.toUpperCase();
}

/**
 * Checks if a string is entirely lowercase.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isLowerCase("hello"); // true
 * isLowerCase("Hello"); // false
 * isLowerCase("123"); // true (no letters to compare)
 * isLowerCase(""); // false
 * isLowerCase(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is lowercase, false otherwise.
 */
export function isLowerCase(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return str === str.toLowerCase();
}

/**
 * Checks if a string is a valid email address.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isEmail("test@example.com"); // true
 * isEmail("invalid-email"); // false
 * isEmail(""); // false
 * isEmail(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid email, false otherwise.
 */
export function isEmail(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}

/**
 * Checks if a string is a valid URL.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isUrl("https://example.com"); // true
 * isUrl("invalid-url"); // false
 * isUrl(""); // false
 * isUrl(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid URL, false otherwise.
 */
export function isUrl(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string is a valid UUID (version 1–5).
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isUUID("f47ac10b-58cc-4372-a567-0e02b2c3d479"); // true
 * isUUID("invalid-uuid"); // false
 * isUUID(""); // false
 * isUUID(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid UUID, false otherwise.
 */
export function isUUID(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}

/**
 * Checks if a string is valid JSON.
 * Handles null/undefined inputs and non-string values.
 *
 * @example
 * isJSON('{"name": "John"}'); // true
 * isJSON('invalid-json'); // false
 * isJSON(''); // false
 * isJSON(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is valid JSON, false otherwise.
 */
export function isJSON(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

/**
 * Checks if a string contains only hexadecimal characters (0-9, A-F, a-f).
 *
 * @example
 * isHex("1a3f"); // true
 * isHex("1A3F"); // true
 * isHex("1g3f"); // false
 * isHex(""); // false
 * isHex(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is hexadecimal, false otherwise.
 */
export function isHex(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9A-Fa-f]+$/.test(str);
}

/**
 * Checks if a string is a valid credit card number (Luhn algorithm).
 *
 * @example
 * isCreditCard("4111111111111111"); // true (Visa test number)
 * isCreditCard("1234567890123456"); // false
 * isCreditCard(""); // false
 * isCreditCard(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid credit card number, false otherwise.
 */
export function isCreditCard(str: unknown): boolean {
  if (!isValidString(str) || str.length < 13 || str.length > 19) return false;
  
  const cleaned = str.replace(/\D/g, '');
  if (cleaned.length < 13 || cleaned.length > 19) return false;

  // Luhn algorithm
  let sum = 0;
  let shouldDouble = false;
  
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  
  return sum % 10 === 0;
}

/**
 * Checks if a string is a valid IP address (IPv4 or IPv6).
 *
 * @example
 * isIP("192.168.1.1"); // true
 * isIP("2001:0db8:85a3:0000:0000:8a2e:0370:7334"); // true
 * isIP("invalid-ip"); // false
 * isIP(""); // false
 * isIP(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid IP address, false otherwise.
 */
export function isIP(str: unknown): boolean {
  if (!isValidString(str) || str.length === 0) return false;
  
  // IPv4 pattern
  const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  
  // IPv6 pattern (simplified)
  const ipv6Pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
  
  return ipv4Pattern.test(str) || ipv6Pattern.test(str);
}

/**
 * Checks if a string is a valid phone number (basic international format).
 *
 * @example
 * isPhoneNumber("+1-555-123-4567"); // true
 * isPhoneNumber("555-123-4567"); // true
 * isPhoneNumber("invalid-phone"); // false
 * isPhoneNumber(""); // false
 * isPhoneNumber(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid phone number, false otherwise.
 */
export function isPhoneNumber(str: unknown): boolean {
  if (!isValidString(str) || str.length < 10) return false;
  
  // Basic international phone number validation
  return /^[+]?[0-9\s\-().]{10,}$/.test(str.replace(/\s/g, ''));
}

/**
 * Checks if a string is a valid date string (YYYY-MM-DD format).
 *
 * @example
 * isDate("2023-12-25"); // true
 * isDate("2023-13-25"); // false
 * isDate("invalid-date"); // false
 * isDate(""); // false
 * isDate(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid date, false otherwise.
 */
export function isDate(str: unknown): boolean {
  if (!isValidString(str) || str.length !== 10) return false;
  
  const pattern = /^(\d{4})-(\d{2})-(\d{2})$/;
  const match = str.match(pattern);
  
  if (!match) return false;
  
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);
  
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  
  // Basic validation for month days
  const daysInMonth = [31, (year % 4 === 0 ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}

/**
 * Checks if a string is a valid time string (HH:MM:SS format).
 *
 * @example
 * isTime("12:30:45"); // true
 * isTime("25:30:45"); // false
 * isTime("invalid-time"); // false
 * isTime(""); // false
 * isTime(null); // false
 *
 * @param str - The string to check.
 * @returns True if the string is a valid time, false otherwise.
 */
export function isTime(str: unknown): boolean {
  if (!isValidString(str) || str.length < 5 || str.length > 8) return false;
  
  const pattern = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
  const match = str.match(pattern);
  
  if (!match) return false;
  
  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const seconds = match[3] ? parseInt(match[3], 10) : 0;
  
  return hours >= 0 && hours < 24 && 
         minutes >= 0 && minutes < 60 && 
         seconds >= 0 && seconds < 60;
}

/**
 * Checks if a string contains only whitespace characters.
 *
 * @example
 * isWhitespace("   "); // true
 * isWhitespace("hello"); // false
 * isWhitespace(""); // true
 * isWhitespace(null); // true
 *
 * @param str - The string to check.
 * @returns True if the string contains only whitespace, false otherwise.
 */
export function isWhitespace(str: unknown): boolean {
  if (!isValidString(str)) return true;
  return /^\s*$/.test(str);
}

/**
 * Checks if a string matches a specific pattern (regex).
 *
 * @example
 * matchesPattern("abc123", /^[a-z]+\d+$/); // true
 * matchesPattern("123abc", /^[a-z]+\d+$/); // false
 * matchesPattern("", /^.*$/); // true
 * matchesPattern(null, /^.*$/); // false
 *
 * @param str - The string to check.
 * @param pattern - The regex pattern to match against.
 * @returns True if the string matches the pattern, false otherwise.
 */
export function matchesPattern(str: unknown, pattern: RegExp): boolean {
  if (!isValidString(str)) return false;
  return pattern.test(str);
}

/**
 * Checks if a string has a minimum length.
 *
 * @example
 * hasMinLength("hello", 3); // true
 * hasMinLength("hi", 3); // false
 * hasMinLength("", 1); // false
 * hasMinLength(null, 1); // false
 *
 * @param str - The string to check.
 * @param minLength - The minimum required length.
 * @returns True if the string meets the minimum length, false otherwise.
 * @throws {Error} If minLength is negative.
 */
export function hasMinLength(str: unknown, minLength: number): boolean {
  if (minLength < 0) throw new Error('Minimum length must be non-negative');
  if (!isValidString(str)) return false;
  return str.length >= minLength;
}

/**
 * Checks if a string does not exceed a maximum length.
 *
 * @example
 * hasMaxLength("hello", 10); // true
 * hasMaxLength("hello", 3); // false
 * hasMaxLength("", 0); // true
 * hasMaxLength(null, 0); // true
 *
 * @param str - The string to check.
 * @param maxLength - The maximum allowed length.
 * @returns True if the string does not exceed the maximum length, false otherwise.
 * @throws {Error} If maxLength is negative.
 */
export function hasMaxLength(str: unknown, maxLength: number): boolean {
  if (maxLength < 0) throw new Error('Maximum length must be non-negative');
  if (!isValidString(str)) return true;
  return str.length <= maxLength;
}

/**
 * Checks if a string length is within a specified range.
 *
 * @example
 * isLengthBetween("hello", 3, 10); // true
 * isLengthBetween("hi", 3, 10); // false
 * isLengthBetween("", 0, 0); // true
 * isLengthBetween(null, 0, 0); // false
 *
 * @param str - The string to check.
 * @param min - The minimum length (inclusive).
 * @param max - The maximum length (inclusive).
 * @returns True if the string length is within the range, false otherwise.
 * @throws {Error} If min or max are negative, or if min > max.
 */
export function isLengthBetween(str: unknown, min: number, max: number): boolean {
  if (min < 0 || max < 0) throw new Error('Length bounds must be non-negative');
  if (min > max) throw new Error('Minimum length cannot exceed maximum length');
  
  if (!isValidString(str)) return false;
  return str.length >= min && str.length <= max;
}