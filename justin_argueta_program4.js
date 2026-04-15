// Justin Argueta
// Program 4 - Broken Code Debugger

const readlineSync = require('readline-sync');

let start = parseInt(readlineSync.question("Enter start number: ")); // Fixed: used parseInt so the input is treated as a number
let end = parseInt(readlineSync.question("Enter end number: ")); // Fixed: used parseInt so the input is treated as a number

let count = 0;
for (let i = start; i <= end; i++) {
    if (i % 2 == 0) { // Fixed: used % to check if the number is even instead of /
        count += 1; // Fixed: changed =+ to += so the count increases correctly
    }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);