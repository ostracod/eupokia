
import * as fs from "fs";
import { createEntryMap } from "./utils.js";

console.log("Reading JSON files...");
const towns = JSON.parse(fs.readFileSync("./townsWithoutItems.json", "utf8"));
const { items } = JSON.parse(fs.readFileSync("./itemsAndPokes.json", "utf8"));
const materials = JSON.parse(fs.readFileSync("./materialEffort.json", "utf8"));
const feasibleItems = JSON.parse(fs.readFileSync("./feasibleItems.json", "utf8"));

const materialMap = createEntryMap(materials);
const itemMap = createEntryMap(items);
const feasibleItemMap = createEntryMap(feasibleItems);

const getItemEffort = (itemName) => {
    const item = itemMap.get(itemName.toLowerCase());
    if (typeof item === "undefined") {
        return 500;
    }
    const { materials } = item;
    if (typeof materials === "undefined") {
        return 500;
    }
    let effort = 0;
    for (const material of materials) {
        effort += material.amount * materialMap.get(material.name).effort;
    }
    return effort;
};

for (const feasibleItem of feasibleItems) {
    feasibleItem.effort = getItemEffort(feasibleItem.name);
}

const getItem = (itemName) => {
    const item = itemMap.get(itemName.toLowerCase());
    if (typeof item === "undefined") {
        return { name: itemName, category: null };
    } else {
        return item;
    }
}

const habitatOpposites = {
    Dry: "Humid",
    Humid: "Dry",
    Warm: "Cool",
    Cool: "Warm",
    Dark: "Bright",
    Bright: "Dark",
};

const greedyPick = (remainingFavorites, habitat, filter) => {
    const habitatOpposite = habitatOpposites[habitat];
    let bestItem = null;
    let bestEffort = null;
    let bestRatio = null;
    for (const feasibleItem of feasibleItems) {
        if (!filter(feasibleItem, habitat) || feasibleItem.category === habitatOpposite) {
            continue;
        }
        const item = getItem(feasibleItem.name);
        const favorites = item.favorites ?? [];
        let faveMatchCount = 0;
        for (const favorite of favorites) {
            if (remainingFavorites.has(favorite)) {
                faveMatchCount += 1;
            }
        }
        const effort = feasibleItem.effort;
        const effectiveFaves = (faveMatchCount <= 0) ? (1 / 500) : faveMatchCount;
        const ratio = effort / effectiveFaves;
        if (bestItem === null || ratio < bestRatio) {
            bestItem = item;
            bestEffort = effort;
            bestRatio = ratio;
        }
    }
    return { item: bestItem, effort: bestEffort };
};

const habitatComplementFilter = (feasibleItem, habitat) => (
    feasibleItem.category === habitat && (feasibleItem.isCertain ?? true)
);

const bigBedFilter = (feasibleItem, habitat) => (
    feasibleItem.category === "Big bed"
);

const notBigBedFilter = (feasibleItem, habitat) => !bigBedFilter(feasibleItem, habitat);

const toyFilter = (feasibleItem, habitat) => (
    getItem(feasibleItem.name).category === "Toy"
);

const decorationFilter = (feasibleItem, habitat) => (
    getItem(feasibleItem.name).category === "Decoration"
);

const permuteList = (values) => {
    if (values.length <= 1) {
        return [values];
    }
    const output = [];
    for (let headIndex = 0; headIndex < values.length; headIndex++) {
        const headValue = values[headIndex];
        const tailValues = [];
        for (let tailIndex = 0; tailIndex < values.length; tailIndex++) {
            if (tailIndex !== headIndex) {
                const tailValue = values[tailIndex];
                tailValues.push(tailValue);
            }
        }
        const tailPerms = permuteList(tailValues);
        for (const tailPerm of tailPerms) {
            output.push([headValue, ...tailPerm]);
        }
    }
    return output;
};

const initFilterPerms = permuteList(
    [habitatComplementFilter, bigBedFilter, toyFilter, decorationFilter],
);

const assignItemsToHome = (home, habitat) => {
    let bestItems = null;
    let bestEffort = null;
    for (const initFilterPerm of initFilterPerms) {
        const homeItems = [];
        let homeEffort = 0;
        const remainingFavorites = new Set(home.favorites);
        const selectItem = (filter) => {
            const { item, effort } = greedyPick(remainingFavorites, habitat, filter);
            if (item === null) {
                return;
            }
            homeItems.push(item);
            homeEffort += effort;
            const favorites = item.favorites ?? [];
            for (const favorite of favorites) {
                remainingFavorites.delete(favorite);
            }
        };
        for (const initFilter of initFilterPerm) {
            selectItem(initFilter);
        }
        while (true) {
            const lastSize = remainingFavorites.size;
            if (lastSize <= 0) {
                break;
            }
            selectItem(notBigBedFilter);
            if (remainingFavorites.size === lastSize) {
                console.log("WARNING: Could not satisfy home favorites!");
                console.log(habitat);
                console.log(Array.from(remainingFavorites).join(", "));
                console.log(home.pokemonList.map((poke) => poke.name).join(", "));
                break;
            }
        }
        if (bestItems === null || homeEffort < bestEffort) {
            bestItems = homeItems;
            bestEffort = homeEffort;
        }
    }
    home.items = bestItems.sort((item1, item2) => item1.name.localeCompare(item2.name));
};

console.log("Assigning items...");
for (const town of towns) {
    const { habitat } = town;
    for (const home of town.homes) {
        assignItemsToHome(home, habitat);
    }
}

const destPath = "./townsWithItems.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(towns));

console.log("Finished.");


