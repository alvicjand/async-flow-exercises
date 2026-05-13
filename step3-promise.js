// Step 3: Promise (Microtask)
// Promise.resolve().then() goes to the microtask queue.
// Microtasks run right after sync code, before macrotasks.
// Expected output: Ordering food → Food paid → Food on the way

console.log("Ordering food");

Promise.resolve().then(() => {
  console.log("Food on the way"); // microtask - runs after sync
});

console.log("Food paid");
