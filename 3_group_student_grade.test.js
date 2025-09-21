// groupStudentsByGrade.test.js
const { groupStudentsByGrade } = require('./3_group_student_grade'); // Adjust the path as needed

describe('groupStudentsByGrade', () => {
  const students = [
    { name: 'Alice', grade: 'A' },
    { name: 'Bob', grade: 'B' },
    { name: 'Charlie', grade: 'A' },
    { name: 'Diana', grade: 'C' },
    { name: 'Eve', grade: 'B' },
    { name: 'Frank', grade: 'A' },
  ];

  test('should correctly group students by their grade', () => {
    const expected = {
      'A': [{ name: 'Alice', grade: 'A' }, { name: 'Charlie', grade: 'A' }, { name: 'Frank', grade: 'A' }],
      'B': [{ name: 'Bob', grade: 'B' }, { name: 'Eve', grade: 'B' }],
      'C': [{ name: 'Diana', grade: 'C' }]
    };
    const result = groupStudentsByGrade(students);
    expect(result).toEqual(expected);
  });

  test('should return an empty object for an empty array', () => {
    const result = groupStudentsByGrade([]);
    expect(result).toEqual({});
  });

  test('should not mutate the original student array', () => {
    // Create a copy to compare against later
    const originalStudents = [...students];
    groupStudentsByGrade(students);
    // The original array should remain unchanged
    expect(students).toEqual(originalStudents);
  });
});