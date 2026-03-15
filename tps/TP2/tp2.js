const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
  input: fs.createReadStream("ordenes25.txt"),
  crlfDelay: Infinity
});

rl.on("line", (line) => {
  console.log(line);
});