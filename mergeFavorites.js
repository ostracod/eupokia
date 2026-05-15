
import * as fs from "fs";
import { createEntryMap } from "./utils.js";

console.log("Reading JSON files...");
const pokes1 = JSON.parse(fs.readFileSync("./pokemon.json", "utf8"));
const items1 = JSON.parse(fs.readFileSync("./itemRecipes.json", "utf8"));
const itemsAndPokes = JSON.parse(fs.readFileSync("./favoriteScrape.json", "utf8"));
const pokes2 = itemsAndPokes.pokes;
const items2 = itemsAndPokes.items;

const lowerCaseFavorites = (pokes) => {
    for (const poke of pokes) {
        poke.favorites = poke.favorites.map((favorite) => favorite.toLowerCase());
    }
}

const findMissingEntries = (entryMap1, entryMap2, entriesName1, entriesName2) => {
    for (const name of entryMap1.keys()) {
        if (!entryMap2.has(name)) {
            console.log(`${entriesName2} is missing ${name}!`);
        }
    }
    for (const name of entryMap2.keys()) {
        if (!entryMap1.has(name)) {
            console.log(`${entriesName1} is missing ${name}!`);
        }
    }
};

const removeAccents = (text) => text.replace(/\u00e9/g, 'e').replace(/\u00c9/g, 'E');

const removeItemAccents = (items) => {
    for (const item of items) {
        item.name = removeAccents(item.name);
        if (typeof item.materials !== "undefined") {
            for (const material of item.materials) {
                material.name = removeAccents(material.name);
            }
        }
    }
};

console.log("Merging Pokemon and item data...");

lowerCaseFavorites(pokes1);
lowerCaseFavorites(pokes2);
const pokeMap1 = createEntryMap(pokes1);
const pokeMap2 = createEntryMap(pokes2);
//findMissingEntries(pokeMap1, pokeMap2, 'pokeMap1', 'pokeMap2');

for (const [name, poke1] of pokeMap1) {
    const poke2 = pokeMap2.get(name);
    if (typeof poke2 === "undefined") {
        continue;
    }
    const mergedFavorites = Array.from(new Set([...poke1.favorites, ...poke2.favorites]));
    if (mergedFavorites.length === 6) {
        poke2.favorites = mergedFavorites;
    } else {
        //console.log(`${name} does not have exactly 6 favorites!`);
        //console.log(poke1.favorites.sort().join(", "));
        //console.log(poke2.favorites.sort().join(", "));
        //console.log("");
        poke2.favorites = poke1.favorites;
    }
}

removeItemAccents(items1);
removeItemAccents(items2);

const itemMap1 = createEntryMap(items1);
const itemMap2 = createEntryMap(items2);
//findMissingEntries(itemMap1, itemMap2, 'itemMap1', 'itemMap2');

const mergedItems = [];
for (const [name, item2] of itemMap2) {
    const favorites = item2.favorites.map((favorite) => favorite.toLowerCase())
    const mergedItem = {
        name: item2.name,
        favorites,
        category: item2.category,
    }
    const item1 = itemMap1.get(name);
    if (typeof item1 !== "undefined") {
        mergedItem.materials = item1.materials;
    }
    mergedItems.push(mergedItem);
}
itemsAndPokes.items = mergedItems;

const destPath = "./itemsAndPokes.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(itemsAndPokes));

console.log("Finished.");


