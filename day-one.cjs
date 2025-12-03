const fs = require("fs");
const { log } = require("console");

const data = fs.readFileSync("advent.txt", "utf-8");

const lines = data.split("\n");
let currentPosition = 50;
let zeroCount = 0;
lines.forEach((line) => {
  const direction = line.substring(0, 1); // "L" or "R"
  const distance = parseInt(line.substring(1), 10); // The number part

  if (direction === "R") {
    currentPosition = (currentPosition + distance) % 100;
  } else if (direction === "L") {
    currentPosition = (currentPosition - distance) % 100;
    currentPosition = (currentPosition + 100) % 100;
  }
  if (currentPosition === 0) {
    zeroCount++;
  }
  log(zeroCount);
});
