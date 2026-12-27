// Swap adjacent pairs per line; odd tail and line breaks (LF/CRLF) stay put.
const f=require("fs"),n=f.readdirSync("/input")[0];
f.writeFileSync("/output/"+n.slice(0,-3)+".out",f.readFileSync("/input/"+n,"utf8").replace(/(.)(.)/gu,"$2$1"));
