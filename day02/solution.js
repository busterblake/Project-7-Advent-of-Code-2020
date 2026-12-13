'use strict';

const fs = require('node:fs');
const path = require('node:path');

// (\d+)-(\d+) = two numbers, ([a-z]) = letter, ([a-z]+) = password
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
const LINE_PATTERN = /^(\d+)-(\d+) ([a-z]): ([a-z]+)$/;

function parseInput(text) {
  const lines = text.trim().split(/\r?\n/);

  return lines.map((line) => {
    // match() returns eithrt [whole match, group 1, group 2, etc] or null
    const match = line.match(LINE_PATTERN);
    if (!match) throw new Error(`Could not read line: "${line}"`);

    // the first comma skips the whole match
    const [, first, second, letter, password] = match;
    return { first: Number(first), second: Number(second), letter, password };
  });
}


function isValidPart1({ first: min, second: max, letter, password }) {



  const count = [...password].filter((ch) => ch === letter).length;
  return count >= min && count <= max;
}




function isValidPart2({ first, second, letter, password }) {
  // the puzzle counts from 1, string count from 0
  const atFirst = password[first - 1] === letter;
  const atSecond = password[second - 1] === letter;

  // XOR
  return atFirst !== atSecond;
}

function part1(entries) {
  // filter() keeps the valid ones only
  return entries.filter(isValidPart1).length;
}

function part2(entries) {
  return entries.filter(isValidPart2).length;
}


if (require.main === module) {
  
  const entries = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(entries));
  console.log('Part 2:', part2(entries));
}


module.exports = { parseInput, part1, part2 };
