function getFactorial(n) {
  
  if (n < 0) {
    return "Factorial is not defined for negative numbers.";
  }
  
  
  if (n === 0) {
    return 1;
  }

  
  let result = 1;

  
  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  
  return result;
}

// Example usage:
console.log(getFactorial(5)); 
console.log(getFactorial(0)); 
console.log(getFactorial(10)); 
console.log(getFactorial(-3)); 
