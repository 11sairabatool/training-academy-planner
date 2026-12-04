// loop-practice.js
// Independent test demonstrating the do...while loop requirement

const sampleCourses = ["Web Development", "Python Backend", "Data Science"];

console.log("=== Testing do...while with Non-Empty Array ===");
let index = 0;
do {
  console.log(`Course ${index + 1}: ${sampleCourses[index]}`);
  index++;
} while (index < sampleCourses.length);

// Empty array demonstration with guard
console.log("\n=== Testing do...while with Empty Array & Guard ===");
const emptyArray = [];
let k = 0;

// Explanation: A do...while loop ALWAYS executes its body at least once BEFORE checking the condition.
// If an empty array is processed without an if-guard, emptyArray[0] returns 'undefined', causing bugs.
if (emptyArray.length > 0) {
  do {
    console.log(emptyArray[k]);
    k++;
  } while (k < emptyArray.length);
} else {
  console.log(
    "Guard Active: Array is empty. Loop safely skipped to prevent undefined access.",
  );
}
