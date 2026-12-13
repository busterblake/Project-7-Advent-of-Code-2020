'use strict';

const fs = require('node:fs');
const path = require('node:path');



const PREAMBLE = 25;



// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER
function parseInput(text) {
  return text.trim().split(/\r?\n/).map(Number);
}

// true if 2 different numbers in window add up to target (same Set trick as day 1)
function isSumOfTwo(window, target) {
  const seen = new Set();
  for (const n of window) {
    const partner = target - n;
    if (partner !== n && seen.has(partner)) return true;
    seen.add(n);
  }
  return false;
}

// preamble = PREAMBLE is a default parameter
function part1(numbers, preamble = PREAMBLE) {
  for (let i = preamble; i < numbers.length; i++) {
    // the 25 numbers right before i (slice doesnt include the end index)
    const window = numbers.slice(i - preamble, i);

    if (!isSumOfTwo(window, numbers[i])) {
      return numbers[i];
    }
  }

  throw new Error('Every num follows the rule');
}


function part2(numbers, target) {
  let start = 0;
  let sum = 0;

  for (let end = 0; end < numbers.length; end++) {
    sum += numbers[end];

    // too big, drop numbers off the left
    while (sum > target && start < end) {
      sum -= numbers[start];
      start++;
    }

    // end > start makes sure its at least 2 numbers
    if (sum === target && end > start) {
      const range = numbers.slice(start, end + 1);
      return Math.min(...range) + Math.max(...range);
    }
  }

  throw new Error('No contiguous range adds up to the target');
}









if (require.main === module) {
  const numbers = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  
  const invalid = part1(numbers);

  console.log('Part 1:', invalid);
  console.log('Part 2:', part2(numbers, invalid));
}


module.exports = { parseInput, part1, part2 };
