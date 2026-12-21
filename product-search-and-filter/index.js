const products = [
  { id: 1, name: "Notebook", category: "stationery", price: 10, inStock: true },
  { id: 2, name: "Desk Lamp", category: "home", price: 35, inStock: false },
  { id: 3, name: "Pen Set", category: "stationery", price: 6, inStock: true },
  {
    id: 4,
    name: "Water Bottle",
    category: "fitness",
    price: 18,
    inStock: true,
  },
];

// Returns products with matching category
function filterByCategory(products, category) {
  return products.filter((product) => product.category === category);
}

// Returns products below the maximum price
function filterByMaxPrice(products, price) {
  return products.filter((product) => product.price <= price);
}

// Returns products which are in-inStock
function getInStockProducts(products) {
  return products.filter((product) => product.inStock === true);
}

// Returns one matching product or undefined
function findProductById(products, ID) {
  return products.find((product) => product.id === ID);
}

// Returns products whose name includes the search text
function searchProducts(products, searchText) {
  const normalizedText = searchText.toLowerCase();

  return products.filter((product) =>
    product.name.toLowerCase().includes(normalizedText),
  );
}

console.log(
  filterByCategory(products, "stationery").map((product) => product.name),
);

console.log(filterByMaxPrice(products, 20).map((product) => product.name));

console.log(findProductById(products, 3));

console.log(searchProducts(products, "pen").map((product) => product.name));

console.log(getInStockProducts(products).map((product) => product.name));

console.log(findProductById(products, 99));
