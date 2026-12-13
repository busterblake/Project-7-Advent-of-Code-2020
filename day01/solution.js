

'use strict';

const fs = require('node:fs');
const path = require('node:path');

const TARGET = 2020;

function parseInput(text) {
  return (
    text
      // trim() removes whitespace
      .trim()
      // split() cuts the string into an array (one line each, works with \r\n too)
      .split(/\r?\n/)
      // map() makes a new array, turning each line into a number
      .map(Number)
  );
}


function findPair(numbers, target) {

  // Set stores unique values
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
  const seen = new Set();

  for (const n of numbers) {
    const partner = target - n;
    if (seen.has(partner)) {
      return [partner, n];
    }
    // added after the check, so a number can't pair with itself
    seen.add(n);
  }

  return null;
}

function part1(numbers) {
  const pair = findPair(numbers, TARGET);
  if (!pair) throw new Error('No two entries add up to 2020');

  const [a, b] = pair;
  return a * b;
}

function part2(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    const a = numbers[i];

    // slice() copies only the entries after i, so `a` isn't reused
    // and the same three numbers are never checked twice
    const pair = findPair(numbers.slice(i + 1), TARGET - a);

    if (pair) {
      const [b, c] = pair;
      return a * b * c;
    }
  }

  throw new Error('No three entries add up to 2020');
}


if (require.main === module) {

  const numbers = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(numbers));
  console.log('Part 2:', part2(numbers));
}


module.exports = { parseInput, part1, part2 };
