// Step 3 — var vs let vs const
const add = function (a, b) { return a + b; };
const subtract = function (a, b) { return a - b; };
const multiply = function (a, b) { return a * b; };

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

// 1. Print
console.log("result1 (var):", result1);
console.log("result2 (let):", result2);
console.log("result3 (const):", result3);

// 2. Redeclaration — redeclaring let/const is a SyntaxError found at PARSE time,
// so the whole file would fail to run. We test each snippet in isolation instead.
console.log("\n--- Redeclaration ---");
const redeclareTests = {
  var: "var a = 1; var a = 2; a;",
  let: "let a = 1; let a = 2;",
  const: "const a = 1; const a = 2;",
};
for (const [kind, code] of Object.entries(redeclareTests)) {
  try {
    new Function(code)();
    console.log(`${kind}: allowed`);
  } catch (err) {
    console.log(`${kind}: ${err.name}: ${err.message}`);
  }
}

// 3. Reassignment
console.log("\n--- Reassignment ---");
result1 = 999;
console.log("var reassigned  ->", result1);
result2 = 888;
console.log("let reassigned  ->", result2);
try {
  result3 = 777;
} catch (err) {
  console.log("const reassigned ->", err.name + ":", err.message);
}

// 4. Access before initialization (each in its own function scope)
console.log("\n--- Access before initialization ---");
(function () { try { console.log("var :", v); var v = 1; } catch (e) { console.log("var :", e.name); } })();
(function () { try { console.log("let :", l); let l = 1; } catch (e) { console.log("let :", e.name + ":", e.message); } })();
(function () { try { console.log("const:", c); const c = 1; } catch (e) { console.log("const:", e.name + ":", e.message); } })();
