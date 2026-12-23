function calculate(operator) {
  const num1Input = document.getElementById("num1").value;
  const num2Input = document.getElementById("num2").value;
  const resultEl = document.getElementById("result");

  if (num1Input === "" || num2Input === "") {
    resultEl.textContent = "Result: Please enter both numbers.";
    return;
  }

  const a = Number(num1Input);
  const b = Number(num2Input);
  let answer;

  switch (operator) {
    case "+":
      answer = a + b;
      break;
    case "-":
      answer = a - b;
      break;
    case "*":
      answer = a * b;
      break;
    case "/":
      if (b === 0) {
        resultEl.textContent = "Result: Cannot divide by zero.";
        return;
      }
      answer = a / b;
      break;
    default:
      resultEl.textContent = "Result: Invalid operation.";
      return;
  }

  resultEl.textContent = `Result: ${answer}`;
}