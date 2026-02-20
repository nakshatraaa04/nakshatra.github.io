// Utility Functions

// Format currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
};

// Checks if user is logged in
const isLoggedIn = () => {
    return localStorage.getItem('currentUser') !== null;
};

// Get current user
const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('currentUser'));
};

// Logout
const logout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

// Update cart count
const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = count;
        cartCountElement.style.display = count > 0 ? 'flex' : 'none';
    }
};

// Render Navbar
const renderNavbar = () => {
    const header = document.querySelector('header');
    if (!header) return;

    const user = getCurrentUser();
    const userMenu = user 
        ? `<div class="dropdown">
             <a href="#" class="icon-btn"><i class="fas fa-user"></i> ${user.name}</a>
             <div class="dropdown-content">
                 ${user.role === 'admin' ? '<a href="admin.html">Admin Panel</a>' : ''}
                 <a href="#" onclick="logout()">Logout</a>
             </div>
           </div>`
        : `<a href="login.html" class="icon-btn"><i class="fas fa-user"></i> Login</a>`;

    header.innerHTML = `
        <nav class="navbar">
            <div class="logo">
                <a href="index.html">NYKAA</a>
            </div>
            <div class="nav-links">
                <a href="index.html">Home</a>
                <a href="products.html">Products</a>
                <div class="dropdown">
                    <a href="products.html?category=makeup">Makeup</a>
                </div>
                <div class="dropdown">
                    <a href="products.html?category=skincare">Skin</a>
                </div>
                <div class="dropdown">
                    <a href="products.html?category=hair">Hair</a>
                </div>
            </div>
            <div class="search-bar">
                <input type="text" id="global-search" placeholder="Search on Nykaa">
                <button onclick="handleSearch()"><i class="fas fa-search"></i></button>
            </div>
            <div class="nav-icons">
                ${userMenu}
                <a href="cart.html" class="icon-btn cart-icon">
                    <i class="fas fa-shopping-bag"></i>
                    <span id="cart-count" class="badge">0</span>
                </a>
            </div>
        </nav>
    `;
    updateCartCount();

    // Setup search listener
    const searchInput = document.getElementById('global-search');
    if(searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }
};

const handleSearch = () => {
    const query = document.getElementById('global-search').value;
    if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
};

// Initialize common elements
document.addEventListener('DOMContentLoaded', () => {
    renderNavbar();
});
