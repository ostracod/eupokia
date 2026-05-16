
# Eupokia

This repo contains scripts to assign Pokemon and items to homes in Pokopia.

## Problem Statement

In Pokopia, the goal is to increase the "comfort level" of Pokemon. The items placed in a Pokemon's home influence the comfort level of the Pokemon. Each home may contain up to four Pokemon, all of which share the same set of items. Items require resources to craft, so the player can save resources by strategically assigning Pokemon and items to homes.

Each Pokemon has five "favorites", excluding favorite flavor. Each item placed in a Pokemon's home may satisfy one or more favorites. Satisfying every favorite of a Pokemon will increase the Pokemon's comfort level.

In addition, each Pokemon has a preferred "habitat". Habitats come in opposite pairs:

* Humid vs Dry
* Bright vs Dark
* Warm vs Cool

Some items "complement" a habitat while contradicting the opposite habitat. For example, a lamp complements the "Bright" habitat while contradicting the "Dark" habitat. If a Pokemon's home contains an item which contradicts the preferred habitat of the Pokemon, the Pokemon's comfort level will decrease.

Lastly, a Pokemon's comfort level will increase if the Pokemon's home contains at least one of each item below:

* Relaxation item (A big bed is best for all Pokemon sizes)
* Toy item
* Decoration item
* Item which complements the Pokemon's preferred habitat

The scripts in this repo will help you maximize the comfort level of your Pokemon while minimizing resources to craft items.

## Usage Instructions

The scripts in this repo require [Node.js](https://nodejs.org/en/download) version 22 or higher. I have tested the scripts in macOS, but they probably work in Linux and might work on Windows.

To assign Pokemon and items to homes, perform these steps in order:

1. Open a terminal and clone this repository on your computer: `git clone https://github.com/ostracod/eupokia.git`
1. Navigate to the repo directory: `cd eupokia`
1. Install Node.js dependencies: `npm install`
1. Convert the Pokemon CSV file to a JSON file: `node readPokemon.js`
1. Convert the recipes CSV file to a JSON file: `node readRecipes.js`
1. Merge Pokemon and recipes into a single JSON file: `node mergeFavorites.js`
1. Edit `feasibleItems.txt` in a text editor. **See the section named "Feasible Items" in this README for instructions on how to update the file.**
1. Convert the feasible items TXT file to a JSON file: `node readFeasibleItems.js`
1. Ensure that each favorite has at least one feasible item: `node getFeasibleFavorites.js`
1. Assign Pokemon to homes: `node createHomes.js`
    * This takes a little time.
1. Optionally view favorites of Pokemon assigned to homes: `node printHomeFavorites.js`
1. Assign items to homes: `node assignItems.js`
1. View Pokemon and items assigned to homes: `node printHomeItems.js`

You should also give food to Pokemon which satisfy their favorite flavors. I recommend placing picnic baskets so that Pokemon can take food whenever they are hungry. The `printHomeItems.js` script shows the favorite flavor of each Pokemon, so you can easily determine which food to give them.

## Feasible Items

The script `assignItems.js` will only assign items to homes which are specified in `feasibleItems.txt`. Depending on your progress in the game, some items may or may not be available for your homes. You should update `feasibleItems.txt` to only contain items which you can easily craft OR which you have collected in large quantities. **Make sure to spell item names exactly as listed in the game.**

Furthermore, you must specify each item under the correct category:

* The categories "Bright", "Humid", "Dry", "Warm", and "Cool" should contain items which complement their respective habitats.
    * I don't think there are any items which complement the "Dark" category, so I excluded that category from the file.
* The category "Big bed" should contain big beds (occupying a 2x2 area).
* The category "Neutral" should contain items which are not big beds and do not contradict any habitat.

The game does not explicitly state whether an item complements a habitat, so you need to use your best judgement. In some cases, it is unclear whether an item complements a habitat. For example, it seems like the toilet could complement the "Humid" habitat (it contains some water?), but I'm not sure. **In these cases, you should list the item under the habitat category ending with a question mark.** The `assignItems.js` script will avoid assigning such items to Pokemon which prefer the opposite habitat, in case the item contradicts the habitat. For example, if you write "Toilet?", the script will not assign toilets to Pokemon who prefer a dry habitat. 

Also, you should make sure `feasibleItems.txt` contains at least one item which satisfies each favorite. Use the script `getFeasibleFavorites.js` as specified in the "Usage Instructions" section to check whether every favorite is satisfied. In my case, I added "Punching bag" to my feasible items to satisfy the "Exercise" favorite. I don't have the recipe for a punching bag, so the item is expensive to craft (I need to use the 3D printer). However, I need to eat the cost if I want to satisfy all favorites.

## Input Data

The scripts in this repo use the following files as input:

* `pokemon.csv`
    * Lists all Pokemon, including their habitats and favorites
    * Downloaded from [this Google Sheet](https://docs.google.com/spreadsheets/d/1YbVctFDD0irBiHuOg0eDDq5k_DQR4ToR5DcTLB3I5Jk/edit?gid=0#gid=0) linked from [this Reddit post](https://www.reddit.com/r/Pokopia/comments/1rtn63e/i_made_the_ultimate_spreadsheet_for_pokopia/)
* `itemRecipes.csv`
    * Lists all item recipes
    * Downloaded from [this Google Sheet](https://docs.google.com/spreadsheets/d/15xYHOfMrvQTAE-UUMGq_P0zbMwoU7GVUsNtGzeYyzMQ/edit?gid=0#gid=0) linked from [this Reddit post](https://www.reddit.com/r/Pokopia/comments/1rulcm6/recipe_tracker_spreadsheet/)
* `favoriteScrape.json`
    * Lists all Pokemon favorites and item favorites
    * Scraped from [serebii.net webpages](https://www.serebii.net/pokemonpokopia/favorites.shtml)
* `materialEffort.json`
    * Lists all crafting materials and subjective effort to obtain
    * I manually populated effort values based on my own subjective assessment
* `feasibleItems.txt`
    * Lists items which are relatively easy to obtain
    * Must be updated according to your available recipes and stored items

## Methodology

The scripts in this repo find a solution in two steps:

1. `createHomes.js` assigns Pokemon to homes so that the number of unique favorites per home is minimized.
1. `assignItems.js` assigns items to homes so that the total crafting effort is minimized.

`createHomes.js` uses a genetic algorithm to evolve homes. The script begins with a random assignment of Pokemon to homes. Then the script randomly swaps pairs of Pokemon, and evaluates whether the new assignment reduces the number of unique favorites per home. This process is repeated many times to avoid a local minimum.

`assignItems.js` uses a greedy algorithm. When assigning each item, the script picks the item with the lowest crafting effort. The script attempts various orders of choosing a habitat complement, big bed, toy, and decoration as the initial items in a home. After assigning these initial items, the script picks items to fulfill all unsatisfied Pokemon favorites.

## Known Limitations

Finding a perfectly optimal assignment of Pokemon and items to homes is extremely difficult (maybe NP-hard?), but the scripts in this repo will find a "pretty good" solution. Ideally the solver would try to assign Pokemon and items to home at the same time to minimize cost. However, solving them separately has a silver lining: As you unlock new item recipes, you can update `feasibleItems.txt` and re-assign items to homes while keeping Pokemon in the same homes.

My input data does not account for event Pokemon very well, such as Hoppip and Sableye. Some of them are missing favorites. The game may be updated in the future with new event Pokemon as well. For the time being, you should put event Pokemon in their own special homes and manually assign items to them.


