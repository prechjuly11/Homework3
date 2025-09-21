/**
 * EXERCISE 4: Format Product Prices using Array.map()
 * 
 * INSTRUCTIONS:
 * Create a function called `formatPrices` that takes an array of product objects
 * and returns a new array where each product has an additional `formattedPrice`
 * property. Use the Array.map() method and avoid mutating the original objects.
 * 
 * REQUIREMENTS:
 * - Use Array.map() method to transform the array
 * - The function should take one parameter: products (array of product objects)
 * - Each product object has properties: name (string) and price (number)
 * - Return a new array with new objects that include all original properties plus formattedPrice
 * - The formattedPrice should be a string with a dollar sign prefix (e.g., "$25")
 * - Do not mutate the original product objects
 * 
 * EXAMPLE:
 * const products = [
 *   { name: 'Laptop', price: 1200 },
 *   { name: 'Mouse', price: 25 }
 * ];
 * 
 * const formattedProducts = formatPrices(products);
 * 
 * Result:
 * [
 *   { name: 'Laptop', price: 1200, formattedPrice: '$1200' },
 *   { name: 'Mouse', price: 25, formattedPrice: '$25' }
 * ]
 */

// An array of product objects
const products = [
  { name: 'Laptop', price: 1200 },
  { name: 'Mouse', price: 25 },
  { name: 'Keyboard', price: 75 },
];

function formatPrices(products) {
  //create new array, immutability
  return products.map(product => {
    return {
      //copy the all item from old array into the new array
      ...product,
      //format the price by add the dollar sign into the new array
      formattedPrice: `$${product.price}` 
    };
  });
}

module.exports = { formatPrices };