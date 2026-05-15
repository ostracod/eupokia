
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
1. Edit `feasibleItems.txt` in a text editor. See the section named "Feasible Items" in this README for instructions on how to update the file.
1. Convert the feasible items TXT file to a JSON file: `node readFeasibleItems.js`
1. Ensure that each favorite has at least one feasible item: `node getFeasibleFavorites.js`
1. Assign Pokemon to homes: `node createHomes.js`
    * This takes a little time.
1. Optionally view favorites of Pokemon assigned to homes: `node printHomeFavorites.js`
1. Assign items to homes: `node assignItems.js`
1. View Pokemon and items assigned to homes: `node printHomeItems.js`

## Feasible Items

TODO: Write this section.

## Known Limitations

TODO: Write this section.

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

TODO: Write this section.


