const productGrid = document.getElementById('productGrid');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const sortOptions = document.getElementById('sortOptions');

// Sample Products
const products = [
  { id: 1, name: 'Smartphone', category: 'electronics', price: 699, rating: 4.5, img:'images/phone123.jpg'},
  { id: 2, name: 'Laptop', category: 'electronics', price: 1200, rating: 4.7, img: 'images/laptop.jpg' },
  { id: 3, name: 'T-Shirt', category: 'clothing', price: 25, rating: 4.2, img: 'images/tshirt.jpg' },
  { id: 4, name: 'Jeans', category: 'clothing', price: 60, rating: 4.4, img: 'images/jeans.jpg' },
  { id: 5, name: 'Novel', category: 'books', price: 15, rating: 4.8, img: 'images/novel223.jpg' },
  { id: 6, name: 'Headphones', category: 'electronics', price: 150, rating: 4.3, img: 'images/headphnnn.jpg' },
  { id: 7, name: 'Jacket', category: 'clothing', price: 120, rating: 4.6, img: 'images/jacket.avif' },
  { id: 8, name: 'Cookbook', category: 'books', price: 30, rating: 4.1, img: 'images/feelgood.jpg' }
];

// Render Products
function renderProducts(filteredProducts) {
  productGrid.innerHTML = '';
  filteredProducts.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="category">${product.category}</p>
      <p class="price">$${product.price}</p>
      <p class="rating">⭐ ${product.rating}</p>
    `;
    productGrid.appendChild(card);
  });
}

// Filter and Sort Logic
function filterAndSort() {
  let filtered = [...products];

  // Filter by category
  const category = categoryFilter.value;
  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  // Filter by price
  const maxPrice = parseFloat(priceFilter.value);
  if (!isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  // Sort
  const sortValue = sortOptions.value;
  if (sortValue === 'price-asc') filtered.sort((a,b) => a.price - b.price);
  if (sortValue === 'price-desc') filtered.sort((a,b) => b.price - a.price);
  if (sortValue === 'rating-asc') filtered.sort((a,b) => a.rating - b.rating);
  if (sortValue === 'rating-desc') filtered.sort((a,b) => b.rating - a.rating);

  renderProducts(filtered);
}

// Event Listeners
categoryFilter.addEventListener('change', filterAndSort);
priceFilter.addEventListener('input', filterAndSort);
sortOptions.addEventListener('change', filterAndSort);

// Initial Render
renderProducts(products);
