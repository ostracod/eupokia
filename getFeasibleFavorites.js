
import * as fs from "fs";
import { createEntryMap } from "./utils.js";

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
        if (recipeMap.has(itemKey)) {
            console.log(`${itemName} does not satisfy any favorites.`);
        } else {
            console.log(`${itemName} does not exist!`);
        }
    } else {
        for (const favoriteName of item.favorites) {
            const favorite = favoriteMap.get(favoriteName);
            favorite.items.push(itemName);
        }
    }
}
const favoriteList = Array.from(favoriteMap.values());

console.log("Writing JSON to file...");

fs.writeFileSync("./feasibleFavorites.json", JSON.stringify(favoriteList, null, 2));

console.log("Finished.");


