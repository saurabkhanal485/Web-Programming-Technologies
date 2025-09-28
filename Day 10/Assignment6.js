


  function arrayNumbers(){
    let number=[];
    for (let i = 2; i < 12; i++) {
    const val = parseInt(process.argv[i], 10);
    if (isNaN(val)) {
      console.error(`Error: Argument ${i-1} ('${process.argv[i]}') is not a valid integer.`);
      process.exit(1);
    }
    number.push(val);
  }
    let evenAddition=0;
    let evenIndexAddition=0;
    let primeAddition=0;
   

    for(let i = 0 ; i < number.length; i++){
        if(number[i]%2==0){
            evenAddition= evenAddition + number[i];
        }
        if(i % 2 == 0){
            evenIndexAddition= evenIndexAddition + number[i];
        }
         let count = 0;
        for (let j = 2; j <= Math.sqrt(number[i]); j++) {
            if (number[i] % j === 0) {
                count++;
                break;
            }
        }
        if (count === 0 && number[i] > 1) {
            primeAddition += number[i];
        }

    }
    console.log("even Numbers addition : ", evenAddition);
    console.log("even Index Numbers addition : ", evenIndexAddition);
    console.log("prime Numbers addition : ", primeAddition);


  }