function Factorial({ number }) {
  const calculateFactorial = (n) => {
    if (n < 0) {
      return "Error: Factorial not defined for negative numbers";
    }
    if (n === 0) {
      return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const factorialResult = calculateFactorial(number);

  return (
    <div>
      <h3>Factorial of {number}</h3>
      <p>{factorialResult}</p>
    </div>
  );
}

export default Factorial;