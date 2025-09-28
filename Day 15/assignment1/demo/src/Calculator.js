function Calculator({ num1, num2 }) {
  const add = parseInt(num1) + parseInt(num2);
  const subtract = parseInt(num1) - parseInt(num2);
  const multiply = parseInt(num1) * parseInt( num2);
  const divide = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

  return (
    <div>
      <h3>Calculator</h3>
      <p>Addition: {add}</p>
      <p>Subtraction: {subtract}</p>
      <p>Multiplication: {multiply}</p>
      <p>Division: {divide}</p>
    </div>
  );
}

export default Calculator;