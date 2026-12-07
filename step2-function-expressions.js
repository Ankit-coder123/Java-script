// Step 2 — Function Expressions with const

// Part A: calling BEFORE initialization
// Prediction: ReferenceError (const is hoisted but stays in the TDZ).
try {
  console.log("Addition:", add(10, 20));
} catch (err) {
  console.log("Before init ->", err.name + ":", err.message);
}

const add = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };
const divide = function (a, b) { return a / b; };

// Part B: calling AFTER initialization
console.log("--- After initialization ---");
console.log("Addition:", add(10, 20));
console.log("Subtraction:", subtract(20, 10));
console.log("Multiplication:", multiply(10, 20));
console.log("Division:", divide(20, 10));
