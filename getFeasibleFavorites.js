
import * as fs from "fs";
import { capitalize, createEntryMap } from "./utils.js";

console.log("Reading JSON files...");
const { items, pokes } = JSON.parse(fs.readFileSync("./itemsAndPokes.json", "utf8"));
const itemRecipes = JSON.parse(fs.readFileSync("./itemRecipes.json", "utf8"));
const feasibleItems = JSON.parse(fs.readFileSync("./feasibleItems.json", "utf8"));

const itemMap = createEntryMap(items);
const recipeMap = createEntryMap(itemRecipes);

const favoriteMap = new Map();
for (const poke of pokes) {
    for (const favoriteName of poke.favorites) {
        if (!favoriteName.endsWith(" flavors") && !favoriteMap.has(favoriteName)) {
            const favorite = { name: favoriteName, items: [] };
            favoriteMap.set(favoriteName, favorite);
        }
    }
}
for (const feasibleItem of feasibleItems) {
    const itemName = feasibleItem.name;
    const itemKey = feasibleItem.name.toLowerCase();
    const item = itemMap.get(itemKey);
    if (typeof item === "undefined") {
        console.log(`Warning: ${itemName} does not satisfy any favorites.`);
    } else {
        for (const favoriteName of item.favorites) {
            const favorite = favoriteMap.get(favoriteName);
            favorite.items.push(itemName);
        }
    }
}
console.log("");
let errorCount = 0;
const favorites = Array.from(favoriteMap.values());
for (const favorite of favorites) {
    if (favorite.items.length <= 0) {
        console.log(`ERROR: "${capitalize(favorite.name)}" favorite is not satisfied by any item!`);
        errorCount += 1;
    }
}
if (errorCount <= 0) {
    console.log("Every favorite is satisfied by at least one item. Good! :-)");
}
console.log("");

const destPath = "./feasibleFavorites.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(favorites, null, 2));

console.log("Finished.");


