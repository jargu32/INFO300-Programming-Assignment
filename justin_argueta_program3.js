// Justin Argueta
// Program 3 - Letter Frequency & First Repeat

const readlineSync = require('readline-sync');

let input = readlineSync.question("Enter a string: ");
let lowerInput = input.toLowerCase();

let frequency = {};
let firstRepeated = "";
let foundRepeat = false;

// Count letters and find first repeated letter
for (let i = 0; i < lowerInput.length; i++) {
    let ch = lowerInput[i];

    if (ch >= 'a' && ch <= 'z') {
        if (frequency[ch] === undefined) {
            frequency[ch] = 1;
        } else {
            frequency[ch]++;

            if (!foundRepeat) {
                firstRepeated = ch;
                foundRepeat = true;
            }
        }
    }
}

console.log("Letter frequencies:");

for (let i = 0; i < lowerInput.length; i++) {
    let ch = lowerInput[i];

    if (ch >= 'a' && ch <= 'z' && frequency[ch] !== 0) {
        console.log(ch + ": " + frequency[ch]);
        frequency[ch] = 0; // prevents printing the same letter more than once
    }
}

if (foundRepeat) {
    console.log("First repeated letter: " + firstRepeated);
} else {
    console.log("First repeated letter: None");
}