'use strict';

const fs = require('node:fs');
const path = require('node:path');

// gives one array of people per group
function parseInput(text) {
  return (
    text
      // fix windows line endings so a blank line is always \n\n
      .replace(/\r\n/g, '\n')
      .trim()
      // blank line = new group
      .split('\n\n')
      // each line is one person
      .map((group) => group.split('\n'))
  );
}

// questions anyone in the group said yes to
function countAnyone(group) {
  // join everyones answers together, the Set gets rid of duplicates
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
  return new Set(group.join('')).size;
}

// questions everyone in the group said yes to
function countEveryone(group) {
  // anything everyone answered has to be in the first persons answers
  const [firstPerson, ...others] = group;

  // keep a letter only if every other person has it too
  // (if theres only one person, others is empty and every() just returns true)
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
  return [...firstPerson].filter((question) => others.every((person) => person.includes(question)))
    .length;
}

function sumOverGroups(groups, countFn) {
  // reduce() adds up the count for each group
  return groups.reduce((total, group) => total + countFn(group), 0);
}

function part1(groups) {
  return sumOverGroups(groups, countAnyone);
}

function part2(groups) {
  return sumOverGroups(groups, countEveryone);
}

if (require.main === module) {
  const groups = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(groups));
  console.log('Part 2:', part2(groups));
}

// lets other files (like a test script) use these functions
module.exports = { parseInput, part1, part2 };
