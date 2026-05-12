
import * as fs from "fs";
import { parse as parseCsv } from "csv-parse/sync";

console.log("Reading Pokemon CSV file...");

const pokemonCsv = fs.readFileSync("./pokemon.csv", "utf8");
const rows = parseCsv(pokemonCsv, { skip_empty_lines: true });
const columnNames = rows[0];
const pokeNumberIndex = columnNames.indexOf("Number");
const pokeNameIndex = columnNames.indexOf("Name");
const ability1Index = columnNames.indexOf("Ability 1");
const ability2Index = columnNames.indexOf("Ability 2");
const habitatIndex = columnNames.indexOf("Habitat");
const favoritesStartIndex = habitatIndex + 1;

const pokemonList = [];
for (let index = 1; index < rows.length; index++) {
    const row = rows[index];
    const numberText = row[pokeNumberIndex];
    const ability1 = row[ability1Index];
    const ability2 = row[ability2Index];
    const abilities = [];
    if (ability1.length > 0) {
        abilities.push(ability1);
    }
    if (ability2.length > 0) {
        abilities.push(ability2);
    }
    const favorites = [];
    for (let index = favoritesStartIndex; index < row.length; index++) {
        const favorite = row[index];
        if (favorite.length > 0) {
            favorites.push(favorite);
        }
    }
    const pokemon = {
        number: parseInt(numberText.substring(1), 10),
        name: row[pokeNameIndex],
        abilities,
        habitat: row[habitatIndex],
        favorites,
    };
    pokemonList.push(pokemon);
}

console.log("Writing Pokemon JSON file...");

fs.writeFileSync("./pokemon.json", JSON.stringify(pokemonList));

console.log("Finished.");


