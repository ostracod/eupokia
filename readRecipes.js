
import * as fs from "fs";
import { parse as parseCsv } from "csv-parse/sync";

const srcPath = "./itemRecipes.csv";
console.log(`Reading from ${srcPath}...`);
const recipesCsv = fs.readFileSync(srcPath, "utf8");

console.log("Converting CSV to JSON...");

const rows = parseCsv(recipesCsv, { skip_empty_lines: true });
const tableRowIndex = 5;
const columnNames = rows[tableRowIndex];
const categoryIndex = columnNames.indexOf("Category");
const nameIndex = columnNames.indexOf("Name");
const materialsIndex = columnNames.indexOf("Materials");

const items = [];
for (let index = tableRowIndex + 1; index < rows.length; index++) {
    const row = rows[index];
    const name = row[nameIndex];
    const category = row[categoryIndex];
    const materialsText = row[materialsIndex];
    let materials = [];
    for (const component of materialsText.split("  ")) {
        const terms = component.split(" * ");
        materials.push({ name: terms[0].toLowerCase(), amount: parseInt(terms[1], 10) });
    }
    items.push({ name, category, materials });
}

const destPath = "./itemRecipes.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(items));

console.log("Finished.");


