const products = [
  { id: 1, name: 'Phone', price: 20000 },
  { id: 2, name: 'Laptop', price: 60000 },
];

export function getProducts() {
  console.log('📦 Fetching products from FAKE DATABASE...');
  return products;
}

export function addProduct(product) {
  products.push({ id: products.length + 1, ...product });
  console.log('✅ Product added to FAKE DATABASE');
}
