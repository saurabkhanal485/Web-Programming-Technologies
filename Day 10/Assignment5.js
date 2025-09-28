
const args = process.argv.slice(2);  

if (args.length !== 1) {
    console.error("Usage: node pattern.js <number between 1 and 5>");
    process.exit(1);
}

const n = parseInt(args[0], 10);

if (isNaN(n)) {
    console.error("Error: Argument is not a number.");
    process.exit(1);
}

if (n < 1 || n > 5) {
    console.error("Error: Number must be between 1 and 5.");
    process.exit(1);
}


for (let i = n; i >= 1; i--) {
    let line = "";
    for (let j = 0; j < i; j++) {
        line += "* ";
    }
    console.log(line.trim()); 
}
