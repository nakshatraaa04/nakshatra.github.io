// Checkout Logic

const handleAddressForm = (e) => {
    e.preventDefault();
    
    const address = {
        name: document.getElementById('addr-name').value,
        phone: document.getElementById('addr-phone').value,
        pincode: document.getElementById('addr-pincode').value,
        addressLine: document.getElementById('addr-line').value,
        city: document.getElementById('addr-city').value,
        state: document.getElementById('addr-state').value
    };

    // Save address to session storage for payment page
    localStorage.setItem('checkoutAddress', JSON.stringify(address));
    
    // Redirect to payment
    window.location.href = 'payment.html';
};

// Render Order Summary on Checkout
const renderCheckoutSummary = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 50;
    const total = subtotal + shipping;

    const summaryHtml = `
        <div style="background: white; padding: 20px; border-radius: 8px;">
            <h3>Order Summary</h3>
            <div style="margin-top: 15px; max-height: 200px; overflow-y: auto;">
                ${cart.map(item => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px;">
                        <span>${item.name} (x${item.quantity})</span>
                        <span>${formatCurrency(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div style="border-top: 1px dashed #ddd; margin-top: 15px; padding-top: 15px;">
                <div style="display: flex; justify-content: space-between; font-weight: 700;">
                    <span>Total to Pay</span>
                    <span>${formatCurrency(total)}</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('checkout-summary').innerHTML = summaryHtml;
};

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('address-form')) {
        document.getElementById('address-form').addEventListener('submit', handleAddressForm);
        renderCheckoutSummary();
    }
});
