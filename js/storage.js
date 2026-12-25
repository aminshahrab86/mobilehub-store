function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function getOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

function updateCartCount() {
    const count = document.getElementById('cart-count');

    if (count) {
        count.textContent = getCart().reduce(
            (sum, item) => sum + item.qty,
            0
        );
    }
}

function addProductToCart(product, qty = 1) {
    let cart = getCart();

    let found = cart.find(item => item.id === product.id);

    if (found) {
        found.qty += qty;
    } else {
        cart.push({
            ...product,
            qty: qty
        });
    }

    saveCart(cart);

    alert('محصول به سبد خرید اضافه شد.');
}

document.addEventListener('DOMContentLoaded', updateCartCount);