document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('payment-form');

    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const cart = getCart();

        if (cart.length === 0) {
            alert('سبد خرید خالی است.');
            location.href = 'cart.html';
            return;
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
        );

        const orders = getOrders();

        orders.push({
            id: Date.now(),
            date: new Date().toLocaleDateString('fa-IR'),
            items: cart.map(item => ({
                name: item.name,
                qty: item.qty
            })),
            total: total
        });

        localStorage.setItem('orders', JSON.stringify(orders));
        saveCart([]);

        location.href = 'success.html';
    });
});