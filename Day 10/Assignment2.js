
function foobar(n){
    if (n%3 == 0 && n%5 == 0) {
        console.log( "\n", n, " Is Divisible by 3 and 5 : foobar");
        return;
    }
    if (n%3 == 0) {
        console.log( "\n",  n, " Is Divisible by 3 : foo");
    }
    if (n%5 == 0) {   
        console.log("\n", n, " Is Divisible by 5 : bar");
    }
    
}

for (i=1;i<=100; i++){
    foobar(i );
   
    
}