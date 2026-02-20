// Admin Logic

// Auth Check
if (!localStorage.getItem('currentUser') || JSON.parse(localStorage.getItem('currentUser')).role !== 'admin') {
    window.location.href = 'login.html';
}

const renderProductList = () => {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const tbody = document.getElementById('admin-products-table');
    
    tbody.innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td><img src="${p.image}" style="width: 40px; height: 40px; object-fit: contain;"></td>
            <td>${p.name}</td>
            <td>${formatCurrency(p.price)}</td>
            <td>${p.category}</td>
            <td>
                <button onclick="deleteProduct(${p.id})" class="btn" style="background: red; color: white; padding: 5px 10px; font-size: 12px;">Delete</button>
            </td>
        </tr>
    `).join('');
};

const handleAddProduct = (e) => {
    e.preventDefault();
    const form = e.target;
    
    const newProduct = {
        id: Date.now(),
        name: form.name.value,
        category: form.category.value,
        price: parseFloat(form.price.value),
        image: form.image.value,
        description: form.description.value,
        rating: 4.5 
    };

    const products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));

    form.reset();
    renderProductList();
    alert('Product Added Successfully');
};

const deleteProduct = (id) => {
    if(confirm('Are you sure you want to delete this product?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        renderProductList();
    }
};

const renderOrderList = () => {
    // Use helper from orders.js if available
    let orders = [];
    if (typeof getOrders === 'function') {
        orders = getOrders();
    } else {
        orders = JSON.parse(localStorage.getItem('orders')) || [];
    }

    const tbody = document.getElementById('admin-orders-table');
    
    tbody.innerHTML = orders.map(o => `
        <tr>
            <td>${o.id}</td>
            <td>${o.userName}</td>
            <td>${new Date(o.date).toLocaleDateString()}</td>
            <td>${formatCurrency(o.total)}</td>
            <td>${o.paymentMethod}</td>
            <td><span style="color: green; font-weight: bold;">${o.status}</span></td>
        </tr>
    `).join('');
};

const switchTab = (tab) => {
    document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
    document.getElementById(`${tab}-section`).style.display = 'block';
    
    document.querySelectorAll('.admin-nav button').forEach(el => el.classList.remove('active'));
    document.getElementById(`btn-${tab}`).classList.add('active');

    if (tab === 'products') renderProductList();
    if (tab === 'orders') renderOrderList();
};

document.addEventListener('DOMContentLoaded', () => {
    renderProductList();
    document.getElementById('add-product-form').addEventListener('submit', handleAddProduct);
});
