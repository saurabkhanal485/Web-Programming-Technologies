function add(...a){
    console.log("from new function");
    let sum=0;

    for(let i=0;i<a.length;i++){
        if(a[i] % 2 !=0){
        sum=sum+a[i];
        }
       
    }
     console.log(sum);
    
    
}

add(10,20,30);
add(11,2,17,4,66);
add(57,47,8,88,98);





