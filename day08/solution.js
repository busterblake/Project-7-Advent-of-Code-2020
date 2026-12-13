'use strict';

const fs = require('node:fs');
const path = require('node:path');

// "jmp -3" -> { op: 'jmp', arg: -3 }
function parseInput(text) {
  return text
    .trim()
    .split(/\r?\n/)
    .map((line) => {
      const [op, arg] = line.split(' ');
      // Number() handles the + and - signs
      return { op, arg: Number(arg) };
    });
}

// runs the program until a line repeats (infinite loop) or it goes past the end
function run(program) {
  let acc = 0;
  let ip = 0; // the line we're on
  const visited = new Set();

  while (ip >= 0 && ip < program.length) {
    
    visited.add(ip);

    const { op, arg } = program[ip];

    switch (op) {
      case 'acc':
        acc += arg;
        ip += 1;
        break;
      case 'jmp':
        ip += arg;
        break;
      case 'nop':
        ip += 1;
        break;
      default:
        throw new Error(`Unknown operation "${op}" on line ${ip}`);
    }
  }

  // only counts as finished if it lands right after the last line
  return { finished: ip === program.length, acc };
}

function part1(program) {
  return run(program).acc;
}

const SWAP = { jmp: 'nop', nop: 'jmp' };



function part2(program) {
  for (let i = 0; i < program.length; i++) {
    const { op } = program[i];

    // acc lines arent broken so skip them
    if (op === 'acc') continue;


    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
    const patched = program.map((instruction, j) =>
      j === i ? { ...instruction, op: SWAP[op] } : instruction
    );

    const result = run(patched);
    if (result.finished) return result.acc;
  }

  throw new Error('No single jmp/nop swap makes the program finish');
}










if (require.main === module) {
  const program = parseInput(fs.readFileSync(path.join(__dirname, 'input.txt'), 'utf8'));

  console.log('Part 1:', part1(program));
  console.log('Part 2:', part2(program));
}


module.exports = { parseInput, run, part1, part2 };
