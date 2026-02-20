// Orders

// Get all orders
const getOrders = () => {
    return JSON.parse(localStorage.getItem('orders')) || [];
};

// Get order by ID
const getOrderById = (orderId) => {
    const orders = getOrders();
    return orders.find(o => o.id === orderId);
};

// Save a new order
const saveOrder = (order) => {
    const orders = getOrders();
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
};

// Update order status
const updateOrderStatus = (orderId, status) => {
    const orders = getOrders();
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex > -1) {
        orders[orderIndex].status = status;
        localStorage.setItem('orders', JSON.stringify(orders));
        return true;
    }
    return false;
};
