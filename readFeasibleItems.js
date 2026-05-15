
import * as fs from "fs";

const srcPath = "./feasibleItems.txt";
console.log(`Reading from ${srcPath}...`);
const lines = fs.readFileSync(srcPath, "utf8").split("\n");

console.log("Converting TXT to JSON...");

const items = [];
let category = null;
for (let line of lines) {
    if (line.length <= 0) {
        continue;
    }
    if (line.startsWith("=====")) {
        const startIndex = line.indexOf(" ") + 1;
        category = line.substring(startIndex)
    } else {
        let name;
        let isCertain;
        if (line.endsWith("?")) {
            name = line.substring(0, line.length - 1);
            isCertain = false;
        } else {
            name = line;
            isCertain = true;
        }
        const item = { name, category };
        if (!isCertain) {
            item.isCertain = false;
        }
        items.push(item);
    }
}

const destPath = "./feasibleItems.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(items));

console.log("Finished.");


