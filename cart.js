// Cart Logic

const getCart = () => {
    return JSON.parse(localStorage.getItem('cart')) || [];
};

const renderCart = () => {
    const cart = getCart();
    const container = document.getElementById('cart-items-container');
    const summaryContainer = document.getElementById('cart-summary');
    
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 50px;">
                <i class="fas fa-shopping-bag" style="font-size: 50px; color: #ddd; margin-bottom: 20px;"></i>
                <h3>Your Bag is Empty</h3>
                <p>Start shopping to add items to your bag</p>
                <a href="products.html" class="btn btn-primary" style="margin-top: 20px; display: inline-block;">Shop Now</a>
            </div>
        `;
        summaryContainer.style.display = 'none';
        return;
    }

    summaryContainer.style.display = 'block';

    container.innerHTML = cart.map(item => `
        <div class="cart-item" style="display: flex; gap: 20px; padding: 20px; border-bottom: 1px solid #eee; background: white;">
            <img src="${item.image}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: contain;">
            <div style="flex-grow: 1;">
                <h4 style="margin-bottom: 5px;">${item.name}</h4>
                <p style="color: #666; font-size: 14px; margin-bottom: 10px;">${item.category}</p>
                <div style="font-weight: 700; margin-bottom: 10px;">${formatCurrency(item.price)}</div>
                
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div class="qty-control" style="display: flex; align-items: center; border: 1px solid #ddd; border-radius: 4px;">
                        <button onclick="updateQty(${item.id}, -1)" style="padding: 5px 10px; border: none; background: none; cursor: pointer;">-</button>
                        <span style="padding: 0 10px;">${item.quantity}</span>
                        <button onclick="updateQty(${item.id}, 1)" style="padding: 5px 10px; border: none; background: none; cursor: pointer;">+</button>
                    </div>
                    <button onclick="removeItem(${item.id})" style="border: none; background: none; color: #ff0000; cursor: pointer; font-size: 14px;">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    renderSummary(cart);
};

const renderSummary = (cart) => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;

    document.getElementById('price-subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('price-shipping').textContent = shipping === 0 ? 'FREE' : formatCurrency(shipping);
    document.getElementById('price-total').textContent = formatCurrency(total);
};

const updateQty = (id, change) => {
    let cart = getCart();
    const item = cart.find(i => i.id === id);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
};

const removeItem = (id) => {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
};

const proceedToCheckout = () => {
    const user = getCurrentUser();
    if (!user) {
        alert('Please login to proceed to checkout');
        window.location.href = 'login.html';
        return;
    }
    window.location.href = 'checkout.html';
};

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});
