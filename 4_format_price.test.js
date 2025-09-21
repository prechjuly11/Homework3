const { formatPrices } = require('./4_format_price'); // Adjust the path as needed

describe('formatPrices', () => {
  const products = [
    { name: 'Laptop', price: 1200 },
    { name: 'Mouse', price: 25 },
    { name: 'Keyboard', price: 75 },
  ];

  test('should return a new array with formatted prices', () => {
    const expected = [
      { name: 'Laptop', price: 1200, formattedPrice: '$1200' },
      { name: 'Mouse', price: 25, formattedPrice: '$25' },
      { name: 'Keyboard', price: 75, formattedPrice: '$75' },
    ];
    const result = formatPrices(products);
    expect(result).toEqual(expected);
  });

  test('should not mutate the original products array', () => {
    // Create a deep copy of the original array to compare against later.
    const originalProducts = JSON.parse(JSON.stringify(products));
    formatPrices(products);
    // The original array and its elements should remain unchanged.
    expect(products).toEqual(originalProducts);
  });

  test('should return an empty array for an empty input', () => {
    const result = formatPrices([]);
    expect(result).toEqual([]);
  });
});