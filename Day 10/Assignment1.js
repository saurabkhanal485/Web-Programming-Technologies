console.log("Hello from node js");



function fact(n){
    if (n==1 || n==0){
        return 1;
    }
    else {
        return n * fact(n-1);
    }
}

console.log(fact(process.argv[2]));