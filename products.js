// Products Logic

// Get products from storage
const getProducts = () => {
    return JSON.parse(localStorage.getItem('products')) || [];
};

// Render Products Grid
const renderProducts = (productsToRender) => {
    const container = document.getElementById('products-container');
    if (!container) return;

    if (productsToRender.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><h3>No products found</h3></div>';
        return;
    }

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="window.location.href='product-details.html?id=${product.id}'" style="cursor: pointer;">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <div class="rating">
                ${getStars(product.rating)} (${product.rating})
            </div>
            <div class="product-price">${formatCurrency(product.price)}</div>
            <button onclick="event.stopPropagation(); addToCart(${product.id})" class="btn btn-primary btn-full">Add to Bag</button>
        </div>
    `).join('');
};

// Helper for stars
const getStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let stars = '';
    for(let i=0; i<fullStars; i++) stars += '<i class="fas fa-star"></i>';
    if(hasHalf) stars += '<i class="fas fa-star-half-alt"></i>';
    return stars;
};

// Add to Cart
const addToCart = (productId) => {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show feedback (simple toast)
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added!';
    btn.style.backgroundColor = '#00b852';
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
    }, 1500);
};

// Filter and Sort
const handleFilters = () => {
    let products = getProducts();
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    if (category) {
        products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
        document.getElementById('page-title').textContent = category.charAt(0).toUpperCase() + category.slice(1);
    }
    
    if (search) {
        products = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        document.getElementById('page-title').textContent = `Search Results for "${search}"`;
    }

    // Sort
    const sortValue = document.getElementById('sort-select').value;
    if (sortValue === 'price-low') {
        products.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        products.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating') {
        products.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(products);
};

// Product Details Page
const initProductDetails = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const products = getProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
        document.querySelector('.product-details-container').innerHTML = '<h2>Product not found</h2>';
        return;
    }

    document.getElementById('pd-image').src = product.image;
    document.getElementById('pd-name').textContent = product.name;
    document.getElementById('pd-category').textContent = product.category;
    document.getElementById('pd-rating').innerHTML = `${getStars(product.rating)} (${product.rating} / 5)`;
    document.getElementById('pd-price').textContent = formatCurrency(product.price);
    document.getElementById('pd-description').textContent = product.description;

    document.getElementById('add-to-bag-btn').onclick = () => addToCart(product.id);
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('products-container')) {
        handleFilters();
        
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', handleFilters);
        }
    }

    if (document.querySelector('.product-details-container')) {
        initProductDetails();
    }
});
