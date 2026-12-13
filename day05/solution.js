'use strict';

const fs = require('node:fs');
const path = require('node:path');

// "FBFBBFFRLR" -> 357
function seatId(pass) {
  const binary = pass

  //fl is 0
  //br is 1
    .replace(/[FL]/g, '0')
    .replace(/[BR]/g, '1');



  return parseInt(binary, 2);
}

function parseInput(text) {
  return text.trim().split(/\r?\n/).map(seatId);
}

function part1(ids) {
  // ...ids spreads the array into individual arguments for Math.max() since Math.max() doesnt
  return Math.max(...ids);
}

function part2(ids) {
  // sort low to high, without (a, b) => a - b it sorts the numbers like text
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
  const sorted = [...ids].sort((a, b) => a - b);

  for (let i = 1; i < sorted.length; i++) {
    // gap of 2 means the seat in between is missing
    if (sorted[i] - sorted[i - 1] === 2) {
      return sorted[i] - 1;
    }
  }

  throw new Error('No missing seat found');
}

if (require.main === module) {
  const ids = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(ids));
  console.log('Part 2:', part2(ids));
}


module.exports = { seatId, parseInput, part1, part2 };
