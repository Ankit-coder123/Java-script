// Step 1 — Function Declarations (called BEFORE they are declared)
// Prediction: works, because function declarations are fully hoisted.

const additionResult = add(10, 20);
const subtractionResult = subtract(20, 10);
const multiplicationResult = multiply(10, 20);
const divisionResult = divide(20, 10);

console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }
