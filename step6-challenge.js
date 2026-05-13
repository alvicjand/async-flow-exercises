// Step 6: Advanced Flow Challenge
// Predict the output before running!
//
// Expected output: Sunrise → Sunset → Noon → Midnight
//
// Explanation:
// 1. "Sunrise"  → sync, runs first
// 2. "Midnight" → setTimeout = macrotask, waits
// 3. "Noon"     → Promise = microtask, queued
// 4. "Sunset"   → sync, runs before queued tasks
// 5. "Noon"     → microtask queue drains next
// 6. "Midnight" → macrotask runs last

console.log("Sunrise");

setTimeout(() => {
  console.log("Midnight"); // macrotask - runs last
}, 0);

Promise.resolve().then(() => {
  console.log("Noon"); // microtask - runs after sync, before macrotask
});

console.log("Sunset");
