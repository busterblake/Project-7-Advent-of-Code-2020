'use strict';

const fs = require('node:fs');
const path = require('node:path');

const PART2_SLOPES = [
  { right: 1, down: 1 },
  { right: 3, down: 1 },
  { right: 5, down: 1 },
  { right: 7, down: 1 },
  { right: 1, down: 2 },
];

function parseInput(text) {
  // each row stays a string, so grid[row][col] is one character
  return text.trim().split(/\r?\n/);
}

// Follows one slope from the top-left corner and counts the '#' squares hit
function countTrees(grid, right, down) {
  const width = grid[0].length;
  let trees = 0;
  let col = 0;

  for (let row = 0; row < grid.length; row += down) {

    
    // % wraps the column back into the repeating pattern
    if (grid[row][col % width] === '#') {
      trees++;
    }
    col += right;
  }

  return trees;
}

function part1(grid) {
  return countTrees(grid, 3, 1);
}

function part2(grid) {
  return (
    PART2_SLOPES
      // map() turns each slope into its tree count
      .map(({ right, down }) => countTrees(grid, right, down))

      // reduce() multiplies all the counts together
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce
      .reduce((product, count) => product * count, 1)
  );
}


if (require.main === module) {

  const grid = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(grid));
  console.log('Part 2:', part2(grid));
}

module.exports = { parseInput, countTrees, part1, part2 };
