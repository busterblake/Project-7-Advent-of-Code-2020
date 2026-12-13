'use strict';

const fs = require('node:fs');
const path = require('node:path');

const MY_BAG = 'shiny gold';





function parseInput(text) {

  // Map
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
  const rules = new Map();





  for (const line of text.trim().split(/\r?\n/)) {
    const [outerColor, contents] = line.split(' bags contain ');
    const inside = [];



    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
    for (const match of contents.matchAll(/(\d+) (\w+ \w+) bags?/g)) {
      inside.push({ count: Number(match[1]), color: match[2] });
    }

    rules.set(outerColor, inside);
  }

  return rules;
}

function part1(rules) {


  const heldBy = new Map();
  for (const [outerColor, inside] of rules) {
    for (const { color: innerColor } of inside) {
      if (!heldBy.has(innerColor)) heldBy.set(innerColor, []);
      heldBy.get(innerColor).push(outerColor);
    }
  }



  const found = new Set();
  const queue = [MY_BAG];

  while (queue.length > 0) {



    // shift() takes the first item off so the array works like a queue
    const color = queue.shift();

    // ?? [] covers the colors that nothing holds
    for (const holder of heldBy.get(color) ?? []) {
      if (!found.has(holder)) {
        found.add(holder);
        queue.push(holder);
      }
    }
  }

  return found.size;
}

// how many bags are inside one bag of this color
function bagsInside(color, rules, memo) {
  if (memo.has(color)) return memo.get(color);

  let total = 0;
  for (const { count, color: innerColor } of rules.get(color) ?? []) {
    // the bags themselves + everything inside each one
    total += count * (1 + bagsInside(innerColor, rules, memo));
  }

  memo.set(color, total);
  return total;
}

function part2(rules) {
  return bagsInside(MY_BAG, rules, new Map());
}





if (require.main === module) {
  const rules = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(rules));
  console.log('Part 2:', part2(rules));
}


module.exports = { parseInput, part1, part2 };
