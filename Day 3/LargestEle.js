const arr = [12,23,14,54,6,5];


let largest= arr[0];

for (i=1; i<arr.length; i++){
    if (arr[i] > largest) {
        largest= arr[i];
    }
}
console.log(largest)