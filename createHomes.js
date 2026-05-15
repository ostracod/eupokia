
import * as fs from "fs";

const maxHomePokes = 4;

const pokesToHome = (pokemonList) => {
    const favorites = new Set();
    for (const pokemon of pokemonList) {
        if (pokemon !== null) {
            for (const favorite of pokemon.favorites) {
                favorites.add(favorite);
            }
        }
    }
    return { pokemonList, favorites: Array.from(favorites) };
};

const randomIndex = (length) => Math.floor(Math.random() * length);

const randomElement = (values) => {
    const index = randomIndex(values.length);
    const element = values[index];
    return [element, index];
};

const shuffleList = (inputValues) => {
    const values = inputValues.slice();
    for (let index1 = values.length - 1; index1 >= 0; index1--) {
        const index2 = randomIndex(index1 + 1);
        const value1 = values[index1];
        const value2 = values[index2];
        values[index1] = value2;
        values[index2] = value1;
    }
    return values;
};

const homesToTown = (homes) => {
    const cost = homes.reduce(
        (accumulator, home) => accumulator + home.favorites.length,
        0,
    );
    return { homes, cost };
};

const mutateTown = (town) => {
    if (town.homes.length <= 1) {
        return town;
    }
    const homes = town.homes.slice();
    let home1;
    let home2;
    let homeIndex1 = 0;
    let homeIndex2 = 0;
    while (homeIndex1 === homeIndex2) {
        ([home1, homeIndex1] = randomElement(homes));
        ([home2, homeIndex2] = randomElement(homes));
    }
    const homePokes1 = home1.pokemonList.slice();
    const homePokes2 = home2.pokemonList.slice();
    const [pokemon1, pokeIndex1] = randomElement(homePokes1);
    const [pokemon2, pokeIndex2] = randomElement(homePokes2);
    homePokes1[pokeIndex1] = pokemon2;
    homePokes2[pokeIndex2] = pokemon1;
    homes[homeIndex1] = pokesToHome(homePokes1);
    homes[homeIndex2] = pokesToHome(homePokes2);
    return homesToTown(homes);
};

const evolveTown = (pokemonList) => {
    const initHomes = [];
    let startIndex = 0;
    while (startIndex < pokemonList.length) {
        const endIndex = Math.min(startIndex + maxHomePokes, pokemonList.length);
        const homePokes = pokemonList.slice(startIndex, endIndex);
        while (homePokes.length < maxHomePokes) {
            homePokes.push(null);
        }
        initHomes.push(pokesToHome(homePokes));
        startIndex = endIndex;
    }
    let bestTown = homesToTown(initHomes);
    for (let count = 0; count < 20000; count++) {
        const town = mutateTown(bestTown);
        if (town.cost < bestTown.cost) {
            bestTown = town;
        }
    }
    bestTown.score = 20 - (bestTown.cost / bestTown.homes.length);
    return bestTown;
};

const assignHomes = (pokemonList) => {
    let bestTown = null;
    const maxCount = 1000;
    for (let count = 0; count < maxCount; count++) {
        const shuffledPokes = shuffleList(pokemonList);
        const town = evolveTown(shuffledPokes);
        if (bestTown === null || town.cost < bestTown.cost) {
            bestTown = town;
        }
        if (count % 50 === 0) {
            console.log(`Progress: ${Math.round(100 * count / maxCount)}%   Score: ${bestTown.score.toFixed(3)}`);
        }
    }
    for (const home of bestTown.homes) {
        home.pokemonList = home.pokemonList.filter((pokemon) => (pokemon !== null));
    }
    return bestTown;
};


const srcPath = "./itemsAndPokes.json";
console.log(`Reading from ${srcPath}...`);
const allPokemon = JSON.parse(fs.readFileSync(srcPath, "utf8")).pokes;

for (const pokemon of allPokemon) {
    const nextFavorites = [];
    for (const favorite of pokemon.favorites) {
        const index = favorite.indexOf(" flavors");
        if (index > 0) {
            pokemon.favoriteFlavor = favorite.substring(0, index);
        } else {
            nextFavorites.push(favorite);
        }
    }
    pokemon.favorites = nextFavorites;
}

const habitatPokes = new Map();
for (const pokemon of allPokemon) {
    if (pokemon.name === "Ditto") {
        // Skip Ditto because they are the playable character.
        continue;
    }
    const { habitat } = pokemon;
    let pokemonList = habitatPokes.get(habitat);
    if (typeof pokemonList === "undefined") {
        pokemonList = [];
        habitatPokes.set(habitat, pokemonList);
    }
    pokemonList.push(pokemon);
}

const separator = "===============================";
const towns = [];
for (const [habitat, pokemonList] of habitatPokes.entries()) {
    console.log(`\nCreating ${habitat} homes...`);
    const town = assignHomes(pokemonList);
    town.habitat = habitat;
    towns.push(town);
    console.log("");
    console.log(separator);
    console.log(`         ${habitat.toUpperCase()} TOWN`);
    console.log(separator);
    const { homes } = town;
    for (let index = 0; index < homes.length; index++) {
        const home = homes[index];
        const pokemonNames = [];
        for (const pokemon of home.pokemonList) {
            if (pokemon !== null) {
                pokemonNames.push(pokemon.name);
            }
        }
        console.log(`Home #${index + 1}: ${pokemonNames.join(", ")}`);
    }
    console.log(`Town score: ${town.score.toFixed(3)}`);
}
console.log("");

const destPath = "./townsWithoutItems.json";
console.log(`Writing to ${destPath}...`);
fs.writeFileSync(destPath, JSON.stringify(towns));

console.log("Finished.");


