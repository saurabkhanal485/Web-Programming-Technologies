function oddEven(n){

    if (n%2==0){
        console.log("Even");
    }
    else {
        console.log("odd");
    }
}

function add(a,b){
    return a+b;
}



module.exports = {
    oddEven,
    add,

}