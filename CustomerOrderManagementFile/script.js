// Customer Orders Management System

let orders = [
    { orderId: 101, customer: "Alice", items: ["Laptop", "Mouse"], total: 1200 },
    { orderId: 102, customer: "Bob", items: ["Phone", "Headphones"], total: 950 },
    { orderId: 103, customer: "Alice", items: ["Keyboard"], total: 150 },
    { orderId: 104, customer: "Charlie", items: ["Monitor"], total: 300 }
];

// 1. Display all orders
console.log("=== All Orders ===");
orders.forEach(order => {
    console.log(`Order ID: ${order.orderId}`);
    console.log(`Customer: ${order.customer}`);
    console.log(`Items: ${order.items.join(", ")}`);
    console.log(`Total Amount: $${order.total}`);
    console.log("------------------------");
});

// 2. Retrieve specific order (by ID or name)
function findOrder(query) {
    const result = orders.filter(
        o => o.orderId.toString() === query || o.customer.toLowerCase() === query.toLowerCase()
    );
    if (result.length > 0) {
        console.log(`=== Orders matching "${query}" ===`);
        console.log(result);
    } else {
        console.log(`No orders found for "${query}"`);
    }
}

// 3. Calculate total revenue
function calculateTotalRevenue() {
    const total = orders.reduce((sum, order) => sum + order.total, 0);
    console.log(`Total Revenue from all orders: $${total}`);
}

// 4. Filter orders by customer
function filterOrdersByCustomer(customerName) {
    const filtered = orders.filter(
        o => o.customer.toLowerCase() === customerName.toLowerCase()
    );
    if (filtered.length > 0) {
        console.log(`=== Orders placed by ${customerName} ===`);
        console.log(filtered);
    } else {
        console.log(`No orders found for customer: ${customerName}`);
    }
}

// Example outputs
findOrder("Alice");        // Search by customer name
findOrder("102");          // Search by order ID
calculateTotalRevenue();   // Total revenue
filterOrdersByCustomer("Alice"); // Orders by specific customer
