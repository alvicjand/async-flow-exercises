// Step 5: Async/Await Flow
// async functions run synchronously until they hit await.
// Code after await becomes a microtask.
// Expected output: Logging in → Fetching profile → Dashboard loaded → Welcome back!

async function loadDashboard() {
  console.log("Fetching profile");       // runs sync inside async function
  await Promise.resolve();
  console.log("Welcome back!");          // resumes as microtask after await
}

console.log("Logging in");
loadDashboard();
console.log("Dashboard loaded");
