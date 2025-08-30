"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  between: () => between,
  camelCase: () => camelCase,
  capitalize: () => capitalize,
  capitalizeWords: () => capitalizeWords,
  contains: () => contains,
  containsWord: () => containsWord,
  countCharacters: () => countCharacters,
  countSubstring: () => countSubstring,
  countWords: () => countWords,
  default: () => index_default,
  endsWith: () => endsWith,
  escapeHTML: () => escapeHTML,
  extractWords: () => extractWords,
  firstWord: () => firstWord,
  fromCharCode: () => fromCharCode,
  getMostFrequentWords: () => getMostFrequentWords,
  getRandomWord: () => getRandomWord,
  getWordStats: () => getWordStats,
  hasMaxLength: () => hasMaxLength,
  hasMinLength: () => hasMinLength,
  hashCode: () => hashCode,
  indexOf: () => indexOf,
  insert: () => insert,
  isAlpha: () => isAlpha,
  isAlphaNumeric: () => isAlphaNumeric,
  isCreditCard: () => isCreditCard,
  isDate: () => isDate,
  isEmail: () => isEmail,
  isEmpty: () => isEmpty,
  isHex: () => isHex,
  isIP: () => isIP,
  isJSON: () => isJSON,
  isLengthBetween: () => isLengthBetween,
  isLowerCase: () => isLowerCase,
  isNotEmpty: () => isNotEmpty,
  isNumeric: () => isNumeric,
  isPhoneNumber: () => isPhoneNumber,
  isTime: () => isTime,
  isUUID: () => isUUID,
  isUpperCase: () => isUpperCase,
  isUrl: () => isUrl,
  isValidSlug: () => isValidSlug,
  isWhitespace: () => isWhitespace,
  kebabCase: () => kebabCase,
  lastIndexOf: () => lastIndexOf,
  lastWord: () => lastWord,
  longestWord: () => longestWord,
  lowerCase: () => lowerCase,
  matchesPattern: () => matchesPattern,
  mostFrequentWords: () => mostFrequentWords,
  padCenter: () => padCenter,
  padEnd: () => padEnd,
  padStart: () => padStart,
  pascalCase: () => pascalCase,
  randomString: () => randomString,
  remove: () => remove,
  removeAccents: () => removeAccents,
  removeWords: () => removeWords,
  repeat: () => repeat,
  replace: () => replace,
  replaceAll: () => replaceAll,
  reverse: () => reverse,
  shortestWord: () => shortestWord,
  slugify: () => slugify,
  snakeCase: () => snakeCase,
  startsWith: () => startsWith,
  strictSlugify: () => strictSlugify,
  stripTags: () => stripTags,
  swapCase: () => swapCase,
  titleCase: () => titleCase,
  toAscii: () => toAscii,
  toCharArray: () => toCharArray,
  toSlug: () => toSlug,
  trim: () => trim,
  trimLeft: () => trimLeft,
  trimRight: () => trimRight,
  truncate: () => truncate,
  truncateWords: () => truncateWords,
  unescapeHTML: () => unescapeHTML,
  uniqueSlug: () => uniqueSlug,
  upperCase: () => upperCase,
  wordAt: () => wordAt,
  words: () => words,
  wordsLongerThan: () => wordsLongerThan,
  wordsShorterThan: () => wordsShorterThan
});
module.exports = __toCommonJS(index_exports);

// src/case.ts
var case_exports = {};
__export(case_exports, {
  camelCase: () => camelCase,
  capitalize: () => capitalize,
  capitalizeWords: () => capitalizeWords,
  kebabCase: () => kebabCase,
  lowerCase: () => lowerCase,
  pascalCase: () => pascalCase,
  snakeCase: () => snakeCase,
  swapCase: () => swapCase,
  titleCase: () => titleCase,
  upperCase: () => upperCase
});

// src/utils/helpers.ts
function isValidString(input) {
  return typeof input === "string";
}
function handleInvalidInput(input, defaultValue = "") {
  return isValidString(input) ? input : defaultValue;
}

// src/case.ts
function capitalize(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.charAt(0).toUpperCase() + validStr.slice(1).toLowerCase();
}
function capitalizeWords(str) {
  const validStr = handleInvalidInput(str);
  return validStr.replace(/\b\w/g, (c) => c.toUpperCase());
}
function upperCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.toUpperCase();
}
function lowerCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.toLowerCase();
}
function camelCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.trim().replace(/[-_\s]+(\w)/g, (_, c) => c.toUpperCase()).replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^[A-Z]/, (c) => c.toLowerCase()).replace(/\s+/g, "").replace(/^./, (c) => c.toLowerCase());
}
function pascalCase(str) {
  const validStr = handleInvalidInput(str);
  const camel = camelCase(validStr);
  return camel.charAt(0).toUpperCase() + camel.slice(1);
}
function kebabCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[-_\s]+/g, "-").toLowerCase().replace(/^-+|-+$/g, "");
}
function snakeCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[-_\s]+/g, "_").toLowerCase().replace(/^_+|_+$/g, "");
}
function titleCase(str, minorWords = []) {
  const validStr = handleInvalidInput(str);
  const minorSet = new Set(minorWords.map((word) => word.toLowerCase()));
  return validStr.toLowerCase().split(/\s+/).map((word, index) => {
    if (index === 0 || !minorSet.has(word)) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    }
    return word;
  }).join(" ");
}
function swapCase(str) {
  const validStr = handleInvalidInput(str);
  return validStr.replace(/./g, (char) => {
    const lower = char.toLowerCase();
    const upper = char.toUpperCase();
    if (char === lower && char !== upper) {
      return upper;
    }
    if (char === upper && char !== lower) {
      return lower;
    }
    return char;
  });
}

// src/trim.ts
var trim_exports = {};
__export(trim_exports, {
  padCenter: () => padCenter,
  padEnd: () => padEnd,
  padStart: () => padStart,
  trim: () => trim,
  trimLeft: () => trimLeft,
  trimRight: () => trimRight,
  truncate: () => truncate
});
function trim(str) {
  const validStr = handleInvalidInput(str);
  return validStr.trim();
}
function trimLeft(str) {
  const validStr = handleInvalidInput(str);
  return validStr.trimStart();
}
function trimRight(str) {
  const validStr = handleInvalidInput(str);
  return validStr.trimEnd();
}
function padStart(str, length, char = " ") {
  if (length < 0) {
    throw new Error("Length must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : " ";
  return validStr.padStart(length, paddingChar);
}
function padEnd(str, length, char = " ") {
  if (length < 0) {
    throw new Error("Length must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : " ";
  return validStr.padEnd(length, paddingChar);
}
function truncate(str, length, suffix = "...") {
  if (length < 0) {
    throw new Error("Length must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix, "...");
  if (validStr.length <= length) {
    return validStr;
  }
  const availableLength = Math.max(0, length - validSuffix.length);
  return validStr.slice(0, availableLength) + validSuffix;
}
function padCenter(str, length, char = " ") {
  if (length < 0) {
    throw new Error("Length must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const paddingChar = char.length > 0 ? char[0] : " ";
  if (validStr.length >= length) {
    return validStr;
  }
  const totalPadding = length - validStr.length;
  const leftPadding = Math.floor(totalPadding / 2);
  const rightPadding = totalPadding - leftPadding;
  return paddingChar.repeat(leftPadding) + validStr + paddingChar.repeat(rightPadding);
}

// src/validate.ts
var validate_exports = {};
__export(validate_exports, {
  hasMaxLength: () => hasMaxLength,
  hasMinLength: () => hasMinLength,
  isAlpha: () => isAlpha,
  isAlphaNumeric: () => isAlphaNumeric,
  isCreditCard: () => isCreditCard,
  isDate: () => isDate,
  isEmail: () => isEmail,
  isEmpty: () => isEmpty,
  isHex: () => isHex,
  isIP: () => isIP,
  isJSON: () => isJSON,
  isLengthBetween: () => isLengthBetween,
  isLowerCase: () => isLowerCase,
  isNotEmpty: () => isNotEmpty,
  isNumeric: () => isNumeric,
  isPhoneNumber: () => isPhoneNumber,
  isTime: () => isTime,
  isUUID: () => isUUID,
  isUpperCase: () => isUpperCase,
  isUrl: () => isUrl,
  isWhitespace: () => isWhitespace,
  matchesPattern: () => matchesPattern
});
function isEmpty(str) {
  if (!isValidString(str)) return true;
  return str.trim().length === 0;
}
function isNotEmpty(str) {
  return !isEmpty(str);
}
function isAlpha(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[A-Za-z]+$/.test(str);
}
function isNumeric(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9]+$/.test(str);
}
function isAlphaNumeric(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[A-Za-z0-9]+$/.test(str);
}
function isUpperCase(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return str === str.toUpperCase();
}
function isLowerCase(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return str === str.toLowerCase();
}
function isEmail(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
}
function isUrl(str) {
  if (!isValidString(str) || str.length === 0) return false;
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}
function isUUID(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}
function isJSON(str) {
  if (!isValidString(str) || str.length === 0) return false;
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}
function isHex(str) {
  if (!isValidString(str) || str.length === 0) return false;
  return /^[0-9A-Fa-f]+$/.test(str);
}
function isCreditCard(str) {
  if (!isValidString(str) || str.length < 13 || str.length > 19) return false;
  const cleaned = str.replace(/\D/g, "");
  if (cleaned.length < 13 || cleaned.length > 19) return false;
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
function isIP(str) {
  if (!isValidString(str) || str.length === 0) return false;
  const ipv4Pattern = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  const ipv6Pattern = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
  return ipv4Pattern.test(str) || ipv6Pattern.test(str);
}
function isPhoneNumber(str) {
  if (!isValidString(str) || str.length < 10) return false;
  return /^[+]?[0-9\s\-().]{10,}$/.test(str.replace(/\s/g, ""));
}
function isDate(str) {
  if (!isValidString(str) || str.length !== 10) return false;
  const pattern = /^(\d{4})-(\d{2})-(\d{2})$/;
  const match = str.match(pattern);
  if (!match) return false;
  const year = parseInt(match[1], 10);
  const month = parseInt(match[2], 10);
  const day = parseInt(match[3], 10);
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > 31) return false;
  const daysInMonth = [31, year % 4 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}
function isTime(str) {
  if (!isValidString(str) || str.length < 5 || str.length > 8) return false;
  const pattern = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
  const match = str.match(pattern);
  if (!match) return false;
  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const seconds = match[3] ? parseInt(match[3], 10) : 0;
  return hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60 && seconds >= 0 && seconds < 60;
}
function isWhitespace(str) {
  if (!isValidString(str)) return true;
  return /^\s*$/.test(str);
}
function matchesPattern(str, pattern) {
  if (!isValidString(str)) return false;
  return pattern.test(str);
}
function hasMinLength(str, minLength) {
  if (minLength < 0) throw new Error("Minimum length must be non-negative");
  if (!isValidString(str)) return false;
  return str.length >= minLength;
}
function hasMaxLength(str, maxLength) {
  if (maxLength < 0) throw new Error("Maximum length must be non-negative");
  if (!isValidString(str)) return true;
  return str.length <= maxLength;
}
function isLengthBetween(str, min, max) {
  if (min < 0 || max < 0) throw new Error("Length bounds must be non-negative");
  if (min > max) throw new Error("Minimum length cannot exceed maximum length");
  if (!isValidString(str)) return false;
  return str.length >= min && str.length <= max;
}

// src/modify.ts
var modify_exports = {};
__export(modify_exports, {
  between: () => between,
  contains: () => contains,
  countCharacters: () => countCharacters,
  countSubstring: () => countSubstring,
  endsWith: () => endsWith,
  escapeHTML: () => escapeHTML,
  indexOf: () => indexOf,
  insert: () => insert,
  isValidSlug: () => isValidSlug,
  lastIndexOf: () => lastIndexOf,
  remove: () => remove,
  repeat: () => repeat,
  replace: () => replace,
  replaceAll: () => replaceAll,
  slugify: () => slugify,
  startsWith: () => startsWith,
  strictSlugify: () => strictSlugify,
  stripTags: () => stripTags,
  unescapeHTML: () => unescapeHTML,
  uniqueSlug: () => uniqueSlug
});
function contains(str, substring) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  if (validSubstring.length === 0) return false;
  return validStr.includes(validSubstring);
}
function startsWith(str, prefix) {
  const validStr = handleInvalidInput(str);
  const validPrefix = handleInvalidInput(prefix);
  return validStr.startsWith(validPrefix);
}
function endsWith(str, suffix) {
  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix);
  return validStr.endsWith(validSuffix);
}
function countSubstring(str, substring) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  if (validSubstring.length === 0) return 0;
  const escapedSubstring = validSubstring.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matches = validStr.match(new RegExp(escapedSubstring, "g"));
  return matches ? matches.length : 0;
}
function countCharacters(str) {
  const validStr = handleInvalidInput(str);
  return validStr.length;
}
function indexOf(str, substring) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  return validStr.indexOf(validSubstring);
}
function lastIndexOf(str, substring) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  return validStr.lastIndexOf(validSubstring);
}
function replace(str, search, replacement) {
  const validStr = handleInvalidInput(str);
  const validSearch = handleInvalidInput(search);
  const validReplacement = handleInvalidInput(replacement);
  if (validSearch.length === 0) return validStr;
  const index = validStr.indexOf(validSearch);
  if (index === -1) return validStr;
  return validStr.substring(0, index) + validReplacement + validStr.substring(index + validSearch.length);
}
function replaceAll(str, search, replacement) {
  const validStr = handleInvalidInput(str);
  const validSearch = handleInvalidInput(search);
  const validReplacement = handleInvalidInput(replacement);
  if (validSearch.length === 0) return validStr;
  return validStr.split(validSearch).join(validReplacement);
}
function remove(str, substring) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  if (validSubstring.length === 0) return validStr;
  const escapedSubstring = validSubstring.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return validStr.replace(new RegExp(escapedSubstring, "g"), "");
}
function slugify(str, options = {}) {
  const {
    replacement = "-",
    lower = true,
    trim: trim2 = true,
    removeWords: removeWords2 = [],
    preserveCase = []
  } = options;
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  const removeWordsSet = new Set(removeWords2.map((word) => word.toLowerCase()));
  const preserveCaseSet = new Set(preserveCase);
  let processed = validStr;
  if (trim2) {
    processed = processed.trim();
  }
  if (lower) {
    processed = processed.replace(/\b\w+\b/g, (word) => {
      return preserveCaseSet.has(word) ? word : word.toLowerCase();
    });
  }
  processed = processed.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
  if (removeWordsSet.size > 0) {
    processed = processed.split(" ").filter((word) => !removeWordsSet.has(word.toLowerCase())).join(" ");
  }
  let slug = processed.replace(/\s+/g, replacement).replace(new RegExp(`[${replacement}]+`, "g"), replacement).replace(new RegExp(`^[${replacement}]+|[${replacement}]+$`, "g"), "");
  if (slug.length === 0) {
    slug = "untitled";
  }
  if (replacement !== "-") {
    const escapedReplacement = replacement.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    slug = slug.replace(new RegExp(`[${escapedReplacement}]+`, "g"), replacement);
  }
  return slug;
}
function strictSlugify(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "").substring(0, 100);
}
function isValidSlug(slug) {
  const validSlug = handleInvalidInput(slug);
  if (validSlug.length === 0) return false;
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(validSlug);
}
function uniqueSlug(baseSlug, existingSlugs = []) {
  let slug = handleInvalidInput(baseSlug);
  if (slug.length === 0) {
    slug = "untitled";
  } else {
    slug = slugify(slug);
  }
  if (!existingSlugs.includes(slug)) {
    return slug;
  }
  let counter = 1;
  let uniqueSlug2 = "";
  do {
    uniqueSlug2 = `${slug}-${counter}`;
    counter++;
  } while (existingSlugs.includes(uniqueSlug2));
  return uniqueSlug2;
}
function escapeHTML(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function unescapeHTML(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'").replace(/&#x27;/g, "'").replace(/&#x2F;/g, "/");
}
function stripTags(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.replace(/<\/?[^>]+(>|$)/g, "");
}
function insert(str, substring, index) {
  const validStr = handleInvalidInput(str);
  const validSubstring = handleInvalidInput(substring);
  if (validStr.length === 0) return validSubstring;
  if (validSubstring.length === 0) return validStr;
  let actualIndex = index;
  if (index < 0) {
    actualIndex = Math.max(0, validStr.length + index);
  }
  actualIndex = Math.min(Math.max(0, actualIndex), validStr.length);
  return validStr.slice(0, actualIndex) + validSubstring + validStr.slice(actualIndex);
}
function between(str, start, end) {
  const validStr = handleInvalidInput(str);
  const validStart = handleInvalidInput(start);
  const validEnd = handleInvalidInput(end);
  if (validStr.length === 0 || validStart.length === 0 || validEnd.length === 0) {
    return "";
  }
  const startIndex = validStr.indexOf(validStart);
  if (startIndex === -1) return "";
  const endIndex = validStr.indexOf(validEnd, startIndex + validStart.length);
  if (endIndex === -1) return "";
  return validStr.substring(startIndex + validStart.length, endIndex);
}
function repeat(str, times) {
  if (times < 0) {
    throw new Error("Repetition count must be a non-negative number");
  }
  if (!Number.isInteger(times)) {
    throw new Error("Repetition count must be an integer");
  }
  const validStr = handleInvalidInput(str);
  if (times === 0) {
    return "";
  }
  return validStr.repeat(times);
}

// src/words.ts
var words_exports = {};
__export(words_exports, {
  containsWord: () => containsWord,
  countWords: () => countWords,
  extractWords: () => extractWords,
  firstWord: () => firstWord,
  getMostFrequentWords: () => getMostFrequentWords,
  getRandomWord: () => getRandomWord,
  getWordStats: () => getWordStats,
  lastWord: () => lastWord,
  longestWord: () => longestWord,
  mostFrequentWords: () => mostFrequentWords,
  removeWords: () => removeWords,
  shortestWord: () => shortestWord,
  truncateWords: () => truncateWords,
  wordAt: () => wordAt,
  words: () => words,
  wordsLongerThan: () => wordsLongerThan,
  wordsShorterThan: () => wordsShorterThan
});
function words(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return [];
  return validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/gu) || [];
}
function countWords(input, options = {}) {
  const {
    ignoreNumbers = false,
    minLength = 1,
    caseSensitive = false,
    defaultCount = 0
  } = options;
  if (typeof input !== "string" || !input.trim()) {
    return defaultCount;
  }
  let str = caseSensitive ? input : input.toLowerCase();
  const allWords = str.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];
  const filtered = allWords.filter((word) => {
    if (ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (word.length < minLength) return false;
    return true;
  });
  return filtered.length;
}
function getMostFrequentWords(str, options = {}) {
  const { limit = 10, ...countOptions } = options;
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return [];
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];
  const filteredWords = allWords.filter((word) => {
    if (countOptions.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (countOptions.minLength && word.length < countOptions.minLength) return false;
    return true;
  });
  const frequencyMap = /* @__PURE__ */ new Map();
  filteredWords.forEach((word) => {
    const finalWord = countOptions.caseSensitive ? word : word.toLowerCase();
    frequencyMap.set(finalWord, (frequencyMap.get(finalWord) || 0) + 1);
  });
  return Array.from(frequencyMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, limit);
}
function getRandomWord(str, options = {}) {
  const { defaultWord = "" } = options;
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return defaultWord;
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];
  const filteredWords = allWords.filter((word) => {
    if (options.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (options.minLength && word.length < options.minLength) return false;
    return true;
  });
  if (filteredWords.length === 0) return defaultWord;
  const randomIndex = Math.floor(Math.random() * filteredWords.length);
  return options.caseSensitive ? filteredWords[randomIndex] : filteredWords[randomIndex].toLowerCase();
}
function getWordStats(str, options = {}) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) {
    return { total: 0, unique: 0, averageLength: 0, longest: 0, shortest: 0 };
  }
  const allWords = validStr.match(/\b[\p{L}\p{N}’'-]+\b/gu) || [];
  const filteredWords = allWords.filter((word) => {
    if (options.ignoreNumbers && /^[0-9]+$/.test(word)) return false;
    if (options.minLength && word.length < options.minLength) return false;
    return true;
  });
  if (filteredWords.length === 0) {
    return { total: 0, unique: 0, averageLength: 0, longest: 0, shortest: 0 };
  }
  const normalizedWords = options.caseSensitive ? filteredWords : filteredWords.map((w) => w.toLowerCase());
  const uniqueWords = new Set(normalizedWords);
  const totalLength = filteredWords.reduce((sum, word) => sum + word.length, 0);
  const lengths = filteredWords.map((word) => word.length);
  return {
    total: filteredWords.length,
    unique: uniqueWords.size,
    averageLength: Math.round(totalLength / filteredWords.length * 100) / 100,
    longest: Math.max(...lengths),
    shortest: Math.min(...lengths)
  };
}
function firstWord(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  const match = validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/u);
  return match ? match[0] : "";
}
function lastWord(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  const matches = validStr.match(/\b[\w.'%+-]+@[\w.-]+\.[a-zA-Z]{2,}\b|\b[\w'-]+\b/gu) || [];
  return matches.length > 0 ? matches[matches.length - 1] : "";
}
function truncateWords(str, count, suffix = "...") {
  if (count < 0) {
    throw new Error("Word count must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const validSuffix = handleInvalidInput(suffix, "...");
  if (validStr.length === 0 || count === 0) return "";
  const wordsArr = validStr.split(/\s+/).filter((word) => word.length > 0);
  return wordsArr.length > count ? wordsArr.slice(0, count).join(" ") + validSuffix : validStr;
}
function extractWords(str, pattern) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return [];
  if (!pattern) return [];
  let regex;
  try {
    if (typeof pattern === "string") {
      if (pattern.trim().length === 0) return [];
      const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      regex = new RegExp(`\\b${escaped}\\b`, "g");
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
function longestWord(str) {
  const validStr = handleInvalidInput(str);
  const wordList = words(validStr);
  if (wordList.length === 0) return "";
  return wordList.reduce((longest, current) => current.length > longest.length ? current : longest, "");
}
function shortestWord(str) {
  const validStr = handleInvalidInput(str);
  const wordList = words(validStr);
  if (wordList.length === 0) return "";
  return wordList.reduce((shortest, current) => current.length < shortest.length || shortest === "" ? current : shortest, "");
}
function wordsLongerThan(str, minLength, options = {}) {
  if (minLength < 0) {
    throw new Error("Minimum length must be a non-negative number");
  }
  const {
    ignoreCase = false,
    stripPunctuation = false,
    wordSplitter = /\s+/,
    limit,
    allowDuplicates = true
  } = options;
  if (limit !== void 0 && limit < 1) {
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
  const uniqueWords = allowDuplicates ? filteredWords : [...new Set(filteredWords)];
  if (limit !== void 0) {
    return uniqueWords.slice(0, limit);
  }
  return uniqueWords;
}
function wordsShorterThan(str, maxLength, options = {}) {
  if (maxLength < 0) {
    throw new Error("Maximum length must be a non-negative number");
  }
  const {
    ignoreCase = false,
    stripPunctuation = false,
    wordSplitter = /\s+/,
    limit,
    allowDuplicates = true
  } = options;
  if (limit !== void 0 && limit < 1) {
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
  const uniqueWords = allowDuplicates ? filteredWords : [...new Set(filteredWords)];
  if (limit !== void 0) {
    return uniqueWords.slice(0, limit);
  }
  return uniqueWords;
}
function wordAt(str, index) {
  const validStr = handleInvalidInput(str);
  const wordList = validStr.split(/\s+/).filter(Boolean);
  if (index >= 0) {
    return index < wordList.length ? wordList[index] : "";
  } else {
    const normalizedIndex = wordList.length + index;
    return normalizedIndex >= 0 && normalizedIndex < wordList.length ? wordList[normalizedIndex] : "";
  }
}
function removeWords(str, wordsToRemove = []) {
  const validStr = handleInvalidInput(str);
  let wordsToRemoveArray = [];
  if (typeof wordsToRemove === "string") {
    wordsToRemoveArray = [wordsToRemove];
  } else if (Array.isArray(wordsToRemove)) {
    wordsToRemoveArray = wordsToRemove;
  } else {
    throw new Error("wordsToRemove must be a string or an array of strings");
  }
  if (validStr.length === 0 || wordsToRemoveArray.length === 0) {
    return validStr;
  }
  const wordsToRemoveSet = new Set(
    wordsToRemoveArray.map((word) => word.toLowerCase())
  );
  return words(validStr).filter((word) => !wordsToRemoveSet.has(word.toLowerCase())).join(" ");
}
function containsWord(str, word, caseSensitive = false) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0 || word.length === 0) return false;
  const searchStr = caseSensitive ? validStr : validStr.toLowerCase();
  const searchWord = caseSensitive ? word : word.toLowerCase();
  return words(searchStr).includes(searchWord);
}
function mostFrequentWords(str, limit = 10) {
  if (limit < 0) {
    throw new Error("Limit must be a non-negative number");
  }
  const validStr = handleInvalidInput(str);
  const wordList = words(validStr.toLowerCase());
  const frequencyMap = /* @__PURE__ */ new Map();
  wordList.forEach((word) => {
    frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
  });
  return Array.from(frequencyMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, limit);
}

// src/misc.ts
var misc_exports = {};
__export(misc_exports, {
  fromCharCode: () => fromCharCode,
  hashCode: () => hashCode,
  randomString: () => randomString,
  removeAccents: () => removeAccents,
  reverse: () => reverse,
  toAscii: () => toAscii,
  toCharArray: () => toCharArray,
  toSlug: () => toSlug
});
function randomString(length) {
  if (length < 0) {
    throw new Error("Length must be a non-negative number");
  }
  if (!Number.isInteger(length)) {
    throw new Error("Length must be an integer");
  }
  if (length === 0) return "";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);
  return Array.from(
    randomValues,
    (value) => chars.charAt(value % chars.length)
  ).join("");
}
function hashCode(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return 0;
  let hash = 0;
  for (let i = 0; i < validStr.length; i++) {
    const char = validStr.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return hash;
}
function toCharArray(str) {
  const validStr = handleInvalidInput(str);
  return Array.from(validStr);
}
function removeAccents(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return validStr.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function toAscii(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return removeAccents(validStr).replace(/[^\x00-\x7F]/g, "").replace(/\s+/g, " ").trim();
}
function fromCharCode(code) {
  if (typeof code !== "number" || !Number.isFinite(code)) {
    throw new Error("Code must be a finite number");
  }
  if (code < 0 || code > 1114111) {
    throw new Error("Code must be a valid Unicode code point (0-0x10FFFF)");
  }
  if (code <= 65535) {
    return String.fromCharCode(code);
  }
  code -= 65536;
  const highSurrogate = 55296 + (code >> 10);
  const lowSurrogate = 56320 + (code & 1023);
  return String.fromCharCode(highSurrogate, lowSurrogate);
}
function toSlug(str) {
  const validStr = handleInvalidInput(str);
  if (validStr.length === 0) return "";
  return toAscii(validStr).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
}
function reverse(str) {
  const validStr = handleInvalidInput(str);
  return Array.from(validStr).reverse().join("");
}

// src/index.ts
var stringHelper = {
  ...case_exports,
  ...trim_exports,
  ...validate_exports,
  ...modify_exports,
  ...words_exports,
  ...misc_exports
};
var index_default = stringHelper;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  between,
  camelCase,
  capitalize,
  capitalizeWords,
  contains,
  containsWord,
  countCharacters,
  countSubstring,
  countWords,
  endsWith,
  escapeHTML,
  extractWords,
  firstWord,
  fromCharCode,
  getMostFrequentWords,
  getRandomWord,
  getWordStats,
  hasMaxLength,
  hasMinLength,
  hashCode,
  indexOf,
  insert,
  isAlpha,
  isAlphaNumeric,
  isCreditCard,
  isDate,
  isEmail,
  isEmpty,
  isHex,
  isIP,
  isJSON,
  isLengthBetween,
  isLowerCase,
  isNotEmpty,
  isNumeric,
  isPhoneNumber,
  isTime,
  isUUID,
  isUpperCase,
  isUrl,
  isValidSlug,
  isWhitespace,
  kebabCase,
  lastIndexOf,
  lastWord,
  longestWord,
  lowerCase,
  matchesPattern,
  mostFrequentWords,
  padCenter,
  padEnd,
  padStart,
  pascalCase,
  randomString,
  remove,
  removeAccents,
  removeWords,
  repeat,
  replace,
  replaceAll,
  reverse,
  shortestWord,
  slugify,
  snakeCase,
  startsWith,
  strictSlugify,
  stripTags,
  swapCase,
  titleCase,
  toAscii,
  toCharArray,
  toSlug,
  trim,
  trimLeft,
  trimRight,
  truncate,
  truncateWords,
  unescapeHTML,
  uniqueSlug,
  upperCase,
  wordAt,
  words,
  wordsLongerThan,
  wordsShorterThan
});
