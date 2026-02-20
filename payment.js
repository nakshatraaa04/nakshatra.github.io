// Payment Logic

let selectedMethod = 'card';

const togglePaymentMethod = (method) => {
    selectedMethod = method;
    document.querySelectorAll('.payment-option').forEach(el => el.classList.remove('active'));
    document.getElementById(`opt-${method}`).classList.add('active');

    document.querySelectorAll('.payment-form').forEach(el => el.style.display = 'none');
    document.getElementById(`form-${method}`).style.display = 'block';
};

const processPayment = (e) => {
    e.preventDefault();
    
    // Simulate processing
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    setTimeout(() => {
        // Create Order
        createOrder();
    }, 2000);
};

const createOrder = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const address = JSON.parse(localStorage.getItem('checkoutAddress'));
    const user = getCurrentUser();

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;

    const order = {
        id: 'ORD' + Math.floor(Math.random() * 1000000),
        date: new Date().toISOString(),
        userId: user ? user.id : 'guest',
        userName: user ? user.name : address.name, // Use shipping name if guest or fallback
        items: cart,
        total: total,
        address: address,
        paymentMethod: selectedMethod,
        status: 'Confirmed'
    };

    // Save order using orders.js helper
    if (typeof saveOrder === 'function') {
        saveOrder(order);
    } else {
        // Fallback if orders.js not loaded
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    // Clear cart
    localStorage.removeItem('cart');
    localStorage.removeItem('checkoutAddress');

    // Redirect
    window.location.href = `order-success.html?orderId=${order.id}`;
};

document.addEventListener('DOMContentLoaded', () => {
    // Input validation for Card
    const cardNum = document.getElementById('card-number');
    if (cardNum) {
        cardNum.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 16);
        });
    }

    const expiry = document.getElementById('card-expiry');
    if (expiry) {
        expiry.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length >= 2) val = val.substring(0, 2) + '/' + val.substring(2, 4);
            e.target.value = val;
        });
    }

    // Forms
    document.getElementById('form-card').addEventListener('submit', processPayment);
    document.getElementById('form-upi').addEventListener('submit', processPayment);
    document.getElementById('form-cod').addEventListener('submit', processPayment);

    // Initial total
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;
    
    document.querySelectorAll('.pay-amount').forEach(el => el.textContent = formatCurrency(total));
});
