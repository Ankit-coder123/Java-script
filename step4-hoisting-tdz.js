// Step 4 — Variable hoisting & Temporal Dead Zone
// Predictions: A -> undefined | B -> ReferenceError | C -> ReferenceError

console.log("Experiment A (var)");
try {
  console.log(x);
  var x = 100;
} catch (e) { console.log(e.name + ":", e.message); }

console.log("\nExperiment B (let)");
try {
  console.log(y);
  let y = 200;
} catch (e) { console.log(e.name + ":", e.message); }

console.log("\nExperiment C (const)");
try {
  console.log(z);
  const z = 300;
} catch (e) { console.log(e.name + ":", e.message); }
