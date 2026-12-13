'use strict';

const fs = require('node:fs');
const path = require('node:path');

const EYE_COLORS = new Set(['amb', 'blu', 'brn', 'gry', 'grn', 'hzl', 'oth']);

// byr / iyr / eyr have to be 4 digits and between min and max
function isYearBetween(value, min, max) {
  // test() checks if the string matches, \d{4} = exactly 4 digits
  if (!/^\d{4}$/.test(value)) return false;

  const year = Number(value);
  return year >= min && year <= max;
}

// field name -> function that checks its value
// cid isnt in here since its optional
const RULES = {
  byr: (v) => isYearBetween(v, 1920, 2002),
  iyr: (v) => isYearBetween(v, 2010, 2020),
  eyr: (v) => isYearBetween(v, 2020, 2030),

  hgt: (v) => {
    // 183cm goes to ['183cm', '183', 'cm']
    const match = v.match(/^(\d+)(cm|in)$/);
    if (!match) return false;

    const amount = Number(match[1]);
    const unit = match[2];
    return unit === 'cm' ? amount >= 150 && amount <= 193 : amount >= 59 && amount <= 76;
  },

  hcl: (v) => /^#[0-9a-f]{6}$/.test(v),

  ecl: (v) => EYE_COLORS.has(v),

  // checked as a string so leading zeros still count toward the 9 digits
  pid: (v) => /^\d{9}$/.test(v),
};

// the 7 required fields
const REQUIRED_FIELDS = Object.keys(RULES);

function parseInput(text) {
  return (
    text
      // fix windows line endings so a blank line is always \n\n
      .replace(/\r\n/g, '\n')
      .trim()
      // blank line = new passport
      .split('\n\n')
      .map((chunk) => {
        // fields can be split up by spaces or newlines
        const fields = chunk.split(/\s+/);

        // byr:1937 goes to ['byr', '1937']
        const pairs = fields.map((field) => field.split(':'));

        // Object.fromEntries() turns the [key, value] pairs into an object
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries
        return Object.fromEntries(pairs);
      })
  );
}

function hasRequiredFields(passport) {
  // every() is only true if all of them pass
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every
  return REQUIRED_FIELDS.every((field) => Object.hasOwn(passport, field));
}

function hasValidFields(passport) {
  // field has to exist and pass its rule
  return REQUIRED_FIELDS.every(
    (field) => Object.hasOwn(passport, field) && RULES[field](passport[field])
  );
}

function part1(passports) {
  return passports.filter(hasRequiredFields).length;
}

function part2(passports) {
  return passports.filter(hasValidFields).length;
}

if (require.main === module) {
  const passports = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(passports));
  console.log('Part 2:', part2(passports));
}

module.exports = { parseInput, part1, part2 };
