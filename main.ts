// Swap every adjacent pair per line; odd trailing char and newlines stay put.
const fs = require("fs");
const name = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", fs.readFileSync("/input/" + name, "utf8").replace(/([^\n])([^\n])/gu, "$2$1"));
