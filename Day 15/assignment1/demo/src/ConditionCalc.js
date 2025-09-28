function ConditionalCalculator({ num1, num2, operation }) {
  let result;

  switch (operation) {
    case "add":
      result = parseInt(num1) + parseInt(num2);
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
      break;
    default:
      result = "Invalid operation";
  }

  return (
    <div>
      <h3>Conditional Calculator</h3>
      <p>Operation: {operation}</p>
      <p>
        Result: {result}
      </p>
    </div>
  );
}

export default ConditionalCalculator;