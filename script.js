// Step 2: Logical AND (&&)

// A student can enter the exam only if:
// Age is 18 or above AND fee is paid.

let age = 20;
let feePaid = true;

let examAllowed = age >= 18 && feePaid;

console.log("Step 2: Logical AND");

if (examAllowed) {
  console.log("Allowed to enter the exam");
} else {
  console.log("Not allowed to enter the exam");
}

// Step 3: Logical OR (||)

// A user can login if:
// Email is correct OR phone number is correct.

let emailCorrect = false;
let phoneCorrect = true;

let loginAllowed = emailCorrect || phoneCorrect;

console.log("Step 3: Logical OR");

if (loginAllowed) {
  console.log("Login successful");
} else {
  console.log("Login failed");
}

// Step 4: Logical NOT (!)

// If a user is not blocked,
// they can access the website.

let isBlocked = false;

let accessAllowed = !isBlocked;

console.log("Step 4: Logical NOT");

if (accessAllowed) {
  console.log("Access allowed");
} else {
  console.log("Access denied");
}

// Step 5: Combine Logical Operators

// A user gets a special discount if:
// User is logged in AND
// (User is premium OR user has a coupon).

let isLoggedIn = true;
let isPremium = false;
let hasCoupon = true;

let discountAllowed = isLoggedIn && (isPremium || hasCoupon);

console.log("Step 5: Combined Logical Operators");

if (discountAllowed) {
  console.log("Special discount available");
} else {
  console.log("No discount available");
}

// Step 6: Practice Task

// Change the values and observe the results.

let marks = 85;
let attendance = true;

console.log("Step 6: Practice Task");

if (marks >= 50 && attendance) {
  console.log("Student passed");
} else {
  console.log("Student failed");
}
