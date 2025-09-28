
let fruits = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Kiwi'];
console.log("Initial array:", fruits);


function arrayOperations(operation) {
    let newArray;

    switch (operation) {
        case 'map':
             
            newArray = fruits.map(fruit => fruit.toUpperCase());
            console.log("Mapped array (all uppercase):", newArray);
            break;

        case 'filter':
            
            newArray = fruits.filter(fruit => fruit.length > 5);
            console.log("Filtered array (fruits with > 5 letters):", newArray);
            break;

        case 'sort':
            
            newArray = [...fruits].sort(); 
            console.log("Sorted array (alphabetical):", newArray);
            break;

        case 'push':
            
            fruits.push('Pineapple');
            console.log("Array after push:", fruits);
            break;

        case 'pop':
            
            const removedItem = fruits.pop();
            console.log(`Array after pop (removed: ${removedItem}):`, fruits);
            break;

        case 'slice':
            
            newArray = fruits.slice(1, 4);
            console.log("Sliced array (from index 1 to 3):", newArray);
            break;

        default:
            console.log(`Operation '${operation}' is not supported.`);
            break;
    }
}



console.log("\n--- Performing 'map' operation ---");
arrayOperations('map');

console.log("\n--- Performing 'filter' operation ---");
arrayOperations('filter');

console.log("\n--- Performing 'sort' operation ---");
arrayOperations('sort');

console.log("\n--- Performing 'push' operation ---");
arrayOperations('push');

console.log("\n--- Performing 'pop' operation ---");
arrayOperations('pop');

console.log("\n--- Performing 'slice' operation ---");
arrayOperations('slice');

console.log("\n--- Testing an invalid operation ---");
arrayOperations('reverse');

console.log("\nFinal state of the original array:", fruits);

