'use strict';

const fs = require('node:fs');
const path = require('node:path');

function parseInput(text) {
  return text.trim().split(/\r?\n/).map(Number);
}




function buildChain(adapters) {



  // sort low to high (a - b so it doesnt sort like text)
  const sorted = [...adapters].sort((a, b) => a - b);



  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/at
  const device = sorted.at(-1) + 3;

  return [0, ...sorted, device];
}

// using every adapter only works in sorted order, so just count the gaps
function part1(adapters) {
  const chain = buildChain(adapters);
  const gapCounts = { 1: 0, 2: 0, 3: 0 };

  for (let i = 1; i < chain.length; i++) {
    const gap = chain[i] - chain[i - 1];

    // gap over 3 means the chain cant be built
    if (gap < 1 || gap > 3) {
      throw new Error(`Impossible gap of ${gap} between ${chain[i - 1]} and ${chain[i]}`);
    }

    gapCounts[gap]++;
  }

  return gapCounts[1] * gapCounts[3];
}


// ways(j) = ways(j-1) + ways(j-2) + ways(j-3)
function part2(adapters) {
  const chain = buildChain(adapters);

  // rating number of ways to get there, theres only 1 way to be at the outlet
  const ways = new Map([[0, 1]]);

 
  for (const rating of chain.slice(1)) {




    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing


    const total =
      (ways.get(rating - 1) ?? 0) + (ways.get(rating - 2) ?? 0) + (ways.get(rating - 3) ?? 0);

    ways.set(rating, total);
  }

  // the device is the last one in the chain
  return ways.get(chain.at(-1));
}

if (require.main === module) {
  const adapters = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(adapters));
  console.log('Part 2:', part2(adapters));
}


module.exports = { parseInput, part1, part2 };
