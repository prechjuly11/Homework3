const { library, addBook } = require('./1_library');

describe('addBook', () => {
  const newBook = {
    title: "The Silmarillion",
    author: "J.R.R. Tolkien",
    year: 1977
  };

  test('should not mutate the original library array', () => {
    const originalLibraryState = [...library];
    addBook(library, newBook);
    expect(library).toEqual(originalLibraryState);
  });

  test('should not use mutable methods like array.push()', () => {
    const originalLibraryLength = library.length;
    addBook(library, newBook);
    expect(library.length).toBe(originalLibraryLength);
  });
});