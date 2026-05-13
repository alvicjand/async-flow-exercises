// Step 2: setTimeout (Macrotask)
// setTimeout goes to the macrotask queue.
// It waits until ALL synchronous code is done first.
// Expected output: Game loading → Game ready → Player joined

console.log("Game loading");

setTimeout(() => {
  console.log("Player joined"); // macrotask - runs last
}, 0);

console.log("Game ready");
