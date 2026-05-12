
import * as fs from "fs";
import { printTownTitle, capitalize } from "./utils.js";

const towns = JSON.parse(fs.readFileSync("./townsWithItems.json", "utf8"));

for (const town of towns) {
    const { habitat, homes } = town;
    printTownTitle(habitat);
    console.log("");
    for (let homeIndex = 0; homeIndex < homes.length; homeIndex++) {
        const home = homes[homeIndex];
        console.log(`= = = ${habitat} Home #${homeIndex + 1} = = =`);
        console.log("");
        console.log("Pokemon:");
        for (const pokemon of home.pokemonList) {
            let line = `> ${pokemon.name} #${pokemon.number}`;
            const { favoriteFlavor } = pokemon;
            if (typeof favoriteFlavor !== "undefined") {
                line += ` (${capitalize(favoriteFlavor)})`;
            }
            console.log(line);
        }
        console.log("");
        console.log("Items:");
        for (const item of home.items) {
            let line = `> ${item.name}`;
            if (item.category !== null) {
                line += ` (${item.category})`;
            }
            console.log(line);
        }
        console.log("");
    }
}


