
export const createEntryMap = (entries) => {
    const output = new Map();
    for (const entry of entries) {
        output.set(entry.name.toLowerCase(), entry);
    }
    return output;
}

export const capitalize = (text) => text.charAt(0).toUpperCase() + text.substring(1, text.length);

export const repeatText = (text, amount) => Array(amount).fill(text).join("");

const titleSeparator = "##########################################";
const titleBorderWidth = 3;
const titleInnerWidth = titleSeparator.length - titleBorderWidth * 2;
const titleBorder = repeatText("#", titleBorderWidth);

export const printTownTitle = (habitat) => {
    console.log(titleSeparator);
    const title = `${habitat.toUpperCase()} TOWN`;
    const leftPad = repeatText(" ", Math.floor((titleInnerWidth - title.length) / 2));
    const rightPad = repeatText(" ", titleInnerWidth - title.length - leftPad.length);
    console.log(titleBorder + leftPad + title + rightPad + titleBorder);
    console.log(titleSeparator);
    
};


