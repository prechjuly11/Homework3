// calculateAge.test.js
const {calculateAge} = require('./2_current_age'); // Assuming the function is in calculateAge.js

describe('calculateAge', () => {
  const birthDate = new Date('1990-05-15T00:00:00');

  test('should return the correct age when the birthday has passed', () => {
    const currentDate = new Date('2025-08-18T00:00:00');
    expect(calculateAge(birthDate, currentDate)).toBe(35);
  });

  test('should return the correct age when the birthday has not yet passed', () => {
    const currentDate = new Date('2025-05-14T00:00:00');
    expect(calculateAge(birthDate, currentDate)).toBe(34);
  });

  test('should handle leap years and February 29th birthdays', () => {
    const leapDayBirthday = new Date('2000-02-29T00:00:00');
    const currentDateBefore = new Date('2025-02-28T00:00:00');
    const currentDateAfter = new Date('2025-03-01T00:00:00');

    expect(calculateAge(leapDayBirthday, currentDateBefore)).toBe(24);
    expect(calculateAge(leapDayBirthday, currentDateAfter)).toBe(25);
  });

  test('should not modify the original birth date object', () => {
    const originalBirthDate = new Date('1990-05-15T00:00:00');
    const originalCurrentDate = new Date('2025-05-15T00:00:00');
    calculateAge(originalBirthDate, originalCurrentDate);
    // After the function call, the original objects should remain unchanged.
    expect(originalBirthDate.getFullYear()).toBe(1990);
    expect(originalCurrentDate.getFullYear()).toBe(2025);
  });
});