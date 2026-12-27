import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const inputDir = "/input";
const outputDir = "/output";

const entries = readdirSync(inputDir)
  .filter((name) => statSync(join(inputDir, name)).isFile())
  .sort();

if (entries.length === 0) {
  throw new Error("No input file found in /input");
}

const inputName = entries[0];
const content = readFileSync(join(inputDir, inputName), "utf8");

// Split keeping line endings: CRLF, LF, or CR are preserved verbatim.
const parts = content.split(/(\r\n|\n|\r)/);

const transformed = parts
  .map((part) => {
    if (part === "\r\n" || part === "\n" || part === "\r") {
      return part;
    }
    // Swap by Unicode code point so surrogate pairs stay intact;
    // an odd trailing character is left in place.
    const chars = Array.from(part);
    let result = "";
    for (let i = 0; i < chars.length; i += 2) {
      if (i + 1 < chars.length) {
        result += chars[i + 1] + chars[i];
      } else {
        result += chars[i];
      }
    }
    return result;
  })
  .join("");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, `${inputName}.out`), transformed, "utf8");
