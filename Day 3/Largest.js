function largestElement(arr){
    let largestNum=arr[0];

    for(let i=1;i<arr.length;i++){
        if(arr[i]>largestNum)

            largestNum=arr[i]
    }
    console.log(largestNum)
}
