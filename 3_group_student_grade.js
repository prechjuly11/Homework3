/**
 * EXERCISE 3: Group Students by Grade using Array.reduce()
 * 
 * INSTRUCTIONS:
 * Create a function called `groupStudentsByGrade` that groups an array of student
 * objects by their grade using the Array.reduce() method. The function should
 * return an object where keys are grades and values are arrays of students.
 * 
 * REQUIREMENTS:
 * - Use Array.reduce() method to group the students
 * - The function should take one parameter: studentArray (array of student objects)
 * - Each student object has properties: name (string) and grade (string)
 * - Return an object where keys are grades ('A', 'B', 'C', etc.) and values are arrays of student objects
 * - Handle cases where multiple students have the same grade
 * 
 * EXAMPLE:
 * const students = [
 *   { name: 'Alice', grade: 'A' },
 *   { name: 'Bob', grade: 'B' },
 *   { name: 'Charlie', grade: 'A' }
 * ];
 * 
 * const grouped = groupStudentsByGrade(students);
 * 
 * Result:
 * {
 *   'A': [
 *     { name: 'Alice', grade: 'A' },
 *     { name: 'Charlie', grade: 'A' }
 *   ],
 *   'B': [
 *     { name: 'Bob', grade: 'B' }
 *   ]
 * }
 */

const students = [
  { name: 'Alice', grade: 'A' },
  { name: 'Bob', grade: 'B' },
  { name: 'Charlie', grade: 'A' },
  { name: 'Diana', grade: 'C' },
  { name: 'Eve', grade: 'B' },
];

function groupStudentsByGrade(studentArray) {

  //group the student with reduce function
  return studentArray.reduce((acc, student) => {

    //check student's grade
    const grade = student.grade;

    //if the grade key doesn't exist
    //create an empty array for it
    if (!acc[grade]) {
      acc[grade] = [];
    }

    //sort students' grade into their correct array
    acc[grade].push(student);
    return acc;
  }, {}); //start with an empty object
}


module.exports = { groupStudentsByGrade };