const { factorial } = require('./5_factorial'); // Adjust the path as needed

describe('factorial', () => {

  test('should return 1 for a base case of 0', () => {
    expect(factorial(0)).toBe(1);
  });

  test('should return 1 for a base case of 1', () => {
    expect(factorial(1)).toBe(1);
  });

  test('should correctly calculate the factorial of a positive integer', () => {
    expect(factorial(5)).toBe(120); // 5! = 5 * 4 * 3 * 2 * 1
  });

  test('should correctly calculate the factorial of another positive integer', () => {
    expect(factorial(3)).toBe(6); // 3! = 3 * 2 * 1
  });
});