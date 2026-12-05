#!/usr/bin/env node

process.stdout.write('Welcome to Holberton School, what is your name?\n');

if (process.stdin.isTTY) {
  process.stdin.setEncoding('utf8');

  process.stdin.on('data', (data) => {
    process.stdout.write(`Your name is: ${data.trim()}\n`);
  });
} else {
  let input = '';

  process.stdin.setEncoding('utf8');

  process.stdin.on('data', (data) => {
    input += data;
  });

  process.stdin.on('end', () => {
    process.stdout.write(`Your name is: ${input.trim()}\n`);
    process.stdout.write('This important software is now closing\n');
  });
}
