
import * as fs from "fs";
import { capitalize, repeatText, printTownTitle } from "./utils.js";

const towns = JSON.parse(fs.readFileSync("./townsWithoutItems.json", "utf8"));

const padText = (text, length) => repeatText(" ", length - text.length) + text;

const getMaxLength = (textList) => textList.reduce(
    (accumulator, text) => Math.max(accumulator, text.length),
    0,
);

const getFavoriteCounts = (pokemonList) => {
    const countMap = new Map();
    for (const pokemon of pokemonList) {
        for (const favorite of pokemon.favorites) {
            const count = countMap.get(favorite) ?? 0;
            countMap.set(favorite, count + 1)
        }
    }
    const entries = Array.from(countMap);
    entries.sort((entry1, entry2) => entry2[1] - entry1[1]);
    return entries;
};

for (const town of towns) {
    const { habitat, homes } = town;
    printTownTitle(habitat);
    console.log("");
    for (let homeIndex = 0; homeIndex < homes.length; homeIndex++) {
        const home = homes[homeIndex];
        console.log(`= = = ${habitat} Home #${homeIndex + 1} = = =`);
        console.log("");
        const homePokes = home.pokemonList;
        const pokemonLabels = homePokes.map(
            (pokemon) => `${pokemon.name} #${pokemon.number}:`
        );
        const maxNameLength = getMaxLength(pokemonLabels);
        const favoriteCounts = getFavoriteCounts(home.pokemonList);
        const favorites = favoriteCounts.map((favoriteCount) => favoriteCount[0]);
        const splitIndex = Math.ceil(favorites.length / 2);
        let padLength = maxNameLength;
        for (let index = 0; index < splitIndex; index++) {
            const favorite = favorites[index];
            padLength = Math.max(padLength, favorite.length + 1 - index * 2);
        }
        for (let index = 0; index < homePokes.length; index++) {
            const pokemon = homePokes[index];
            const pokemonLabel = pokemonLabels[index];
            const textList = [padText(pokemonLabel, padLength)];
            for (const favorite of favorites) {
                if (pokemon.favorites.includes(favorite)) {
                    textList.push("O");
                } else {
                    textList.push(".");
                }
            }
            console.log(textList.join(" "));
        }
        console.log(repeatText(" ", padLength) + repeatText(" |", favorites.length));
        const lines = [];
        for (let index = 0; index < splitIndex; index++) {
            const favorite = favorites[index];
            const paddedFavorite = padText(capitalize(favorite), padLength - 1 + index * 2);
            const bars = repeatText(" |", splitIndex - index - 1);
            lines.push(paddedFavorite + " -+" + bars);
        }
        for (let index = splitIndex; index < favorites.length; index++) {
            const favorite = favorites[index];
            const bars = repeatText(" |", index - splitIndex);
            lines[favorites.length - index - 1] += bars + " +-- " + capitalize(favorite);
        }
        console.log(lines.join("\n"));
        console.log("");
    }
}


