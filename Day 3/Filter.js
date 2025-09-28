const arr1=[14,13,7,99,45,86,78,64];

const even = arr1.filter( num => num % 2 === 0);

console.log(even);

const products = [
    {name:'apple',  price : 12},
    {name:'mango', price : 15},
    {name:'Pineapple' , price :10}
];

const filteredProducts = products.filter( product => product.price <13 );
console.log(filteredProducts);

