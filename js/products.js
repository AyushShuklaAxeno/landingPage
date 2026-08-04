 const productsGrid = document.querySelector('[data-products-grid]');
const searchInput = document.querySelector('[data-search]');
const filterSelect = document.querySelector('[data-filter]');
const sortSelect = document.querySelector('[data-sort]');
const resultsCount = document.querySelector('[data-results-count]');

const PRODUCTS_URL = 'https://api.escuelajs.co/api/v1/products';

const fallbackProducts = [
  {
    id: 1,
    title: 'Relaxed Overshirt',
    price: 48,
    description: 'Light layering piece for casual outfits.',
    category: { name: 'shirts' },
    images: []
  },
  {
    id: 2,
    title: 'Everyday Tee',
    price: 22,
    description: 'Soft cotton tee with a regular fit.',
    category: { name: 'shirts' },
    images: []
  },
  {
    id: 3,
    title: 'Utility Pants',
    price: 56,
    description: 'Simple trousers made for daily use.',
    category: { name: 'pants' },
    images: []
  }
];

let products = [];

function toCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function normalizeProduct(item, index) {
  return {
    id: item.id ?? index,
    title: item.title ?? 'Untitled product',
    price: Number(item.price) || 0,
    description: item.description ?? 'No description available.',
    category: item.category?.name ?? 'misc',
    image: item.images?.[0] ?? '',
    featured: index < 3
  };
}

function buildCategoryOptions(items) {
  if (!filterSelect) return;

  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))].sort();
  filterSelect.innerHTML = '<option value="all">All categories</option>';

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    filterSelect.appendChild(option);
  });
}

function createCard(product) {
  const article = document.createElement('article');
  article.className = 'product-card product-item';

  const media = document.createElement('div');
  media.className = 'product-media';

  if (product.featured) {
    const badge = document.createElement('span');
    badge.className = 'product-badge';
    badge.textContent = 'Popular';
    media.appendChild(badge);
  }

  if (product.image) {
    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;
    image.loading = "lazy";
    image.width = 400;
    image.height = 300;
    image.decoding = "async";
    image.classList.add("product-img");

    image.addEventListener("load", () => {
      image.classList.add("is-loaded");
    });

    media.appendChild(image);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "product-image-placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    media.appendChild(placeholder);
  }

  const details = document.createElement('div');
  details.className = 'product-details';

  const title = document.createElement('h2');
  title.textContent = product.title;

  const description = document.createElement('p');
  description.textContent = product.description;

  const meta = document.createElement('div');
  meta.className = 'product-meta';

  const price = document.createElement('strong');
  price.textContent = toCurrency(product.price);

  const category = document.createElement('span');
  category.textContent = product.category;

  meta.append(price, category);
  details.append(title, description, meta);
  article.append(media, details);

  return article;
}

function renderProducts(items) {
  if (!productsGrid) return;

  productsGrid.innerHTML = '';
  const fragment = document.createDocumentFragment();
  items.forEach((item) => fragment.appendChild(createCard(item)));
  productsGrid.appendChild(fragment);

  resultsCount.textContent = `${items.length} product${items.length === 1 ? '' : 's'} shown`;
}

function applyFilters() {
  const searchValue = searchInput?.value.trim().toLowerCase() || '';
  const selectedCategory = filterSelect?.value || 'all';
  const selectedSort = sortSelect?.value || 'featured';

  let filtered = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchValue) ||
      product.description.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue);

    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  filtered.sort((a, b) => {
    if (selectedSort === 'price-asc') return a.price - b.price;
    if (selectedSort === 'price-desc') return b.price - a.price;
    if (selectedSort === 'name-asc') return a.title.localeCompare(b.title);
    return Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
  });

  renderProducts(filtered);
}

async function loadProducts() {
  try {
    const response = await fetch(PRODUCTS_URL);
    if (!response.ok) throw new Error('Failed to load products');
    const data = await response.json();
    products = data.map(normalizeProduct);
  } catch {
    products = fallbackProducts.map(normalizeProduct);
  }

  buildCategoryOptions(products);
  applyFilters();
}

searchInput?.addEventListener('input', applyFilters);
filterSelect?.addEventListener('change', applyFilters);
sortSelect?.addEventListener('change', applyFilters);

loadProducts();