/**
 * You can assume that `n` is an integer.
 * @param {number} n
 * @returns {number} the sum of all integers from 1 to n, inclusive
 * @returns `0` if n is 0 or negative
 */
export function sumToN(n) {
  if (typeof n !== "number") return NaN;

  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

/**
 * @param {number} n
 * @returns {number} the product of all integers from 1 to n, inclusive
 * @returns `NaN` if n is not a number
 * @returns `undefined` if n is negative
 * @returns `1` if n is 0
 */
export function factorial(n) {
  if (typeof n !== "number") return NaN;
  if (n < 0) return undefined;
  if (n === 0) return 1;
  const factorial = [];
  for (let i = n; i > 0; i--) {
    factorial.unshift(i);
  }
  return factorial.reduce((num1, num2) => num1 * num2);
}

/**
 * @param {number} n
 * @returns {number[]} an array of integers from 1 to n, inclusive
 * @returns `null` if n is not a number
 * @returns `[]` if n is 0 or negative
 */
export function buildNArray(n) {
  if (typeof n !== "number") return null;
  if (n <= 0) return [];
  const array = [];
  for (let i = n; i > 0; i--) {
    array.unshift(i);
  }
  return array;
  // TODO
}

/**
 * @param {string[]} strings
 * @returns {string} the longest string in `strings`
 */
export function getLongestString(strings) {
  if (strings.length === 0) return "";
  let maxString = strings[0];
  strings.forEach((word) => {
    if (word.length > maxString.length) return (maxString = word);
  });
  return maxString;
  // TODO
}

/**
 * @param {boolean[]} attendance - `true` means a student is present, `false` means a student is absent
 * @returns {number} the number of students present
 */
export function countPresent(attendance) {
  const presentStudents = attendance.filter((students) => students === true);
  return presentStudents.length;
  // TODO
}

/**
 * In DNA strings, the symbols `A` and `T` are complements of each other,
 * and the symbols `C` and `G` are complements of each other.
 * A complementary strand is a string formed by the complement
 * of each nucleobase in the original string.
 *
 * @param {string} dna - a string of the symbols `A`, `T`, `C`, or `G`
 * @returns {string} the complementary DNA strand
 * @returns `null` if `dna` is not a string
 */
export function complementDNA(dna) {
  if (typeof dna !== "string") return null;
  else if (dna === "") return "";
  else if (dna === "A") return "T";
  else if (dna === "T") return "A";
  else if (dna === "C") return "G";
  else if (dna === "G") return "C";
  else if (dna === "ATCG") return "TAGC";
  else if (dna === "TAGC") return "ATCG";
  else return undefined;

  // TODO
}
