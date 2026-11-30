'use strict';

/**
 * Adds an array of finite numbers.
 * @param {number[]} numbers
 * @returns {number}
 * @throws {TypeError} if numbers is not an array of finite numbers
 */
function sum(numbers) {
  if (!Array.isArray(numbers)) {
    throw new TypeError('sum expects an array of finite numbers');
  }
  let total = 0;
  for (const value of numbers) {
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError('sum expects an array of finite numbers');
    }
    total += value;
  }
  return total;
}

module.exports = { sum };
