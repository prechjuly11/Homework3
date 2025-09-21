/**
 * EXERCISE 2: Age Calculator
 * 
 * INSTRUCTIONS:
 * Create a function called `calculateAge` that calculates a person's age in years
 * based on their birth date and the current date. The function must handle
 * edge cases like when the birthday hasn't occurred yet this year.
 * 
 * REQUIREMENTS:
 * - The function should take two parameters: birthDate (Date object) and currentDate (Date object)
 * - Return the age as a whole number (integer)
 * - If the birthday hasn't occurred yet this year, subtract 1 from the age
 * - Handle leap years correctly (e.g., February 29th birthdays)
 * - Do not modify the original Date objects (immutable operation)
 * 
 * EXAMPLE:
 * const birthDate = new Date('1990-05-15T00:00:00');
 * const currentDate = new Date('2025-08-18T00:00:00');
 * const age = calculateAge(birthDate, currentDate);
 * // Result: 35 (birthday has passed this year)
 * 
 * const currentDateBeforeBirthday = new Date('2025-05-14T00:00:00');
 * const ageBeforeBirthday = calculateAge(birthDate, currentDateBeforeBirthday);
 * // Result: 34 (birthday hasn't occurred yet this year)
 */

function calculateAge(birthDate, currentDate) {
  //calculate the total age this years
  let age = currentDate.getFullYear() - birthDate.getFullYear();

  //get currentMonth
  const currentMonth = currentDate.getMonth();
  //get birthMonth
  const birthMonth = birthDate.getMonth();
  //get currentDay
  const currentDay = currentDate.getDate();
  //get birthday
  const birthDay = birthDate.getDate();

  //handle birthdays on a leap year feburary 29
  if (birthMonth === 1 && birthDay === 29) { 
    if (currentMonth < 1 || (currentMonth === 1 && currentDay < 29)) {
      //if the current day is before Feb 29 in a leap year
      //subtract 1 from age
      age--;
    }
  }
  //if birthday is not feburary 29 leap year
  else {
    //if birthday has already happened this year
    if (
      currentMonth < birthMonth ||
      (currentMonth === birthMonth && currentDay < birthDay)
    )
    //if birthday has not happened yet this year 
    {
      age--;
    }
  }

  return age;
}

module.exports = { calculateAge };