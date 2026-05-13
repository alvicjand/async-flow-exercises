// Step 4: Microtask vs Macrotask
// Promise (microtask) always runs before setTimeout (macrotask).
// Expected output: Taking off → Landing → Seat belt on → Baggage claim

console.log("Taking off");

setTimeout(() => {
  console.log("Baggage claim"); // macrotask - runs last
}, 0);

Promise.resolve().then(() => {
  console.log("Seat belt on"); // microtask - runs before macrotask
});

console.log("Landing");
