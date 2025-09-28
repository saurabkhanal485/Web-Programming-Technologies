function multiplyNumbers(a, b) {
    return new Promise((resolve, reject) => {
        if (a > 0 && b > 0) {
            resolve(a * b);
        } else {
            reject("Both numbers must be positive.");
        }
    });
}

const num1 = parseFloat(prompt("Enter the first number:"));
const num2 = parseFloat(prompt("Enter the second number:"));

multiplyNumbers(num1, num2)
    .then(result => {
        console.log(`Multiplication Result: ${result}`);
    })
    .catch(error => {
        console.error(error);
    });
