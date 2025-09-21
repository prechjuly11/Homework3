/**
 * EXERCISE 5: Factorial Function using Recursion
 * 
 * INSTRUCTIONS:
 * Create a recursive function called `factorial` that calculates the factorial
 * of a given non-negative integer. The factorial of n (written as n!) is the
 * product of all positive integers less than or equal to n.
 * 
 * REQUIREMENTS:
 * - Use recursion (the function should call itself)
 * - The function should take one parameter: n (non-negative integer)
 * - Handle the base cases: 0! = 1 and 1! = 1
 * - For n > 1, return n * factorial(n-1)
 * - Assume input will always be a non-negative integer
 * 
 * MATHEMATICAL DEFINITION:
 * - 0! = 1 (by definition)
 * - 1! = 1
 * - n! = n × (n-1) × (n-2) × ... × 2 × 1
 * 
 * EXAMPLE:
 * factorial(0) → 1
 * factorial(1) → 1
 * factorial(3) → 3 × 2 × 1 = 6
 * factorial(5) → 5 × 4 × 3 × 2 × 1 = 120
 * 
 * RECURSIVE BREAKDOWN:
 * factorial(5) = 5 × factorial(4)
 *              = 5 × (4 × factorial(3))
 *              = 5 × (4 × (3 × factorial(2)))
 *              = 5 × (4 × (3 × (2 × factorial(1))))
 *              = 5 × (4 × (3 × (2 × 1)))
 *              = 120
 */

function factorial(n) {
  //0 factorial and 1 factorial case
  if (n === 0 || n === 1) {
    return 1;
  }
  //calculate factorial with recursive
  //call back its function with n -1
  return n * factorial(n - 1);

}

module.exports = { factorial };