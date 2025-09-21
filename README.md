[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=20617921)
# JavaScript Homework Assignment 2 - INF651 Fall 2025

## 📋 Overview

This homework assignment contains 5 JavaScript exercises designed to practice fundamental programming concepts including:
- Immutable array operations
- Date manipulation and age calculations
- Array methods (`reduce`, `map`)
- Recursive functions
- Object manipulation

## 📁 Project Structure

```
hw_js_2_student/
├── README.md                    # This file
├── package.json                 # Project configuration and dependencies
├── 1_library.js                 # Exercise 1: Library Management (Immutable Operations)
├── 1_library.test.js            # Tests for Exercise 1
├── 2_current_age.js             # Exercise 2: Age Calculator
├── 2_current_age.test.js        # Tests for Exercise 2
├── 3_group_student_grade.js     # Exercise 3: Group Students by Grade (Array.reduce)
├── 3_group_student_grade.test.js# Tests for Exercise 3
├── 4_format_price.js            # Exercise 4: Format Product Prices (Array.map)
├── 4_format_price.test.js       # Tests for Exercise 4
├── 5_factorial.js               # Exercise 5: Factorial Function (Recursion)
└── 5_factorial.test.js          # Tests for Exercise 5
```

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation
1. Navigate to the project directory:
   ```bash
   cd hw_js_2_student
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## 🧪 Running Tests

To run all tests:
```bash
npm test
```

To run tests for a specific exercise:
```bash
npm test 1_library.test.js          # Test Exercise 1
npm test 2_current_age.test.js      # Test Exercise 2
npm test 3_group_student_grade.test.js # Test Exercise 3
npm test 4_format_price.test.js     # Test Exercise 4
npm test 5_factorial.test.js        # Test Exercise 5
```

To run tests in watch mode (automatically re-run when files change):
```bash
npm test -- --watch
```

## 📚 Exercise Descriptions

### Exercise 1: Library Management 📖 - 2pts
**File:** `1_library.js`
**Concept:** Immutable array operations

Create a function that adds books to a library array without mutating the original array. Practice using the spread operator and avoiding mutable methods like `push()`.

**Key Learning:** Immutability in JavaScript

### Exercise 2: Age Calculator 🎂 - 2pts
**File:** `2_current_age.js`
**Concept:** Date manipulation

Calculate a person's age based on their birth date and current date, handling edge cases like birthdays that haven't occurred yet this year.

**Key Learning:** Working with Date objects and conditional logic

### Exercise 3: Group Students by Grade 🎓 - 2pts
**File:** `3_group_student_grade.js`
**Concept:** Array.reduce() method

Use the `reduce()` method to group an array of student objects by their grades, creating an object where keys are grades and values are arrays of students.

**Key Learning:** Advanced array methods and object manipulation

### Exercise 4: Format Product Prices 💰 - 2pts
**File:** `4_format_price.js`
**Concept:** Array.map() method

Transform an array of product objects to include formatted price strings while maintaining immutability using the `map()` method.

**Key Learning:** Array transformation and the spread operator

### Exercise 5: Factorial Function 🔢 - 2pts
**File:** `5_factorial.js`
**Concept:** Recursion

Implement a recursive function to calculate the factorial of a number, understanding base cases and recursive calls.

**Key Learning:** Recursive programming patterns


## 🔍 Testing Guidelines

Each exercise comes with comprehensive tests that check:
- **Functionality:** Does the function produce the correct output?
- **Immutability:** Are original objects/arrays left unchanged?
- **Edge Cases:** Does the function handle special cases correctly?
- **Method Usage:** Are the required methods (like `reduce`, `map`) being used?

## 💡 Tips for Success

1. **Read the instructions carefully** - Each exercise file contains detailed instructions and examples
2. **Run tests frequently** - Use `npm test` to check your progress
3. **Understand immutability** - Many exercises require you to avoid mutating original data
4. **Use the provided examples** - They show exactly what input/output is expected
5. **Don't modify test files** - Only edit the main exercise files (not the `.test.js` files)

## 🆘 Common Issues

### Tests not running?
- Make sure you've run `npm install`
- Check that you're in the correct directory
- Verify Node.js is installed: `node --version`

### Import/Export errors?
- Ensure you're using `module.exports = { functionName }`
- Check that function names match exactly what's expected

### Tests failing?
- Read the test descriptions carefully
- Check the exercise instructions for specific requirements
- Make sure you're not mutating original arrays/objects where immutability is required
