/**
 * Validates if the input is a string and handles invalid inputs gracefully.
 * @internal
 * @param input - The input to validate
 * @returns True if the input is a valid string, false otherwise
 */
export function isValidString(input: unknown): input is string {
    return typeof input === 'string';
  }
  
  /**
   * Handles invalid input by returning a default value or empty string.
   * @internal
   * @param input - The input to check
   * @param defaultValue - The default value to return if input is invalid
   * @returns The validated string or default value
   */
  export function handleInvalidInput(input: unknown, defaultValue: string = ''): string {
    return isValidString(input) ? input : defaultValue;
  }
  
  /**
   * Type guard for string arrays
   * @internal
   */
  export function isStringArray(input: unknown): input is string[] {
    return Array.isArray(input) && input.every(item => typeof item === 'string');
  }
  
  /**
   * Normalizes padding character to single character
   * @internal
   */
  export function normalizePaddingChar(char: string): string {
    return char.length > 0 ? char[0] : ' ';
  }