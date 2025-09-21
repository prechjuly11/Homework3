/**
 * EXERCISE 1: Library Management with Immutable Operations
 * 
 * INSTRUCTIONS:
 * Create a function called `addBook` that adds a new book to a library array
 * without mutating the original array. You must use immutable operations
 * (like the spread operator) and avoid mutable methods like push().
 * 
 * REQUIREMENTS:
 * - The function should take two parameters: library (array) and newBook (object)
 * - The function should return a new array containing all existing books plus the new book
 * - The original library array must not be modified (immutable operation)
 * - Do not use array.push() or other mutable methods
 * 
 * EXAMPLE:
 * const library = [
 *   { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 }
 * ];
 * const newBook = { title: "Dune", author: "Frank Herbert", year: 1965 };
 * const updatedLibrary = addBook(library, newBook);
 * 
 * Result:
 * updatedLibrary = [
 *   { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
 *   { title: "Dune", author: "Frank Herbert", year: 1965 }
 * ];
 * // Original library remains unchanged
 */

const library = [
  { title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937 },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien", year: 1954 },
];

function addBook(library, newBook) {

  return {
    //return the new array that consist of all the old array, 
    //and also allow to add newbook into the new array
    ...library, newBook
  };
  
}

module.exports = { library, addBook };