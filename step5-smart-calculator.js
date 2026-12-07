// Step 5 — Final Smart Calculator

const calculatorName = "Smart Calculator"; // const: name
let firstNumber = 20;                       // let: inputs
let secondNumber = 10;

// Requirement 6: addition is a Function Declaration, called BEFORE its definition
var additionResult = add(firstNumber, secondNumber); // var: at least one result

// Requirement 2: Function Expressions with const
const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  // Requirement 9: handle division by zero
  if (b === 0) {
    return "Error: Division by zero is not allowed";
  }
  return a / b;
};

// Requirement 1: single Function Declaration (hoisted)
function add(a, b) {
  return a + b;
}

function runCalculator(a, b) {
  // Requirement 7: expressions are called only after initialization
  console.log("Calculator:", calculatorName);
  console.log("First Number:", a);
  console.log("Second Number:", b);
  console.log("Addition:", add(a, b));
  console.log("Subtraction:", subtract(a, b));
  console.log("Multiplication:", multiply(a, b));
  console.log("Division:", divide(a, b));
}

runCalculator(firstNumber, secondNumber);

console.log("\n--- Edge case: division by zero ---");
runCalculator(20, 0);
