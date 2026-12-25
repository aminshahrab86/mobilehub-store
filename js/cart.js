function renderCart() {
    const cart = getCart();

    const list = document.getElementById('cart-items');
    const empty = document.getElementById('cart-empty');
    const summary = document.getElementById('cart-summary');

    if (!list) return;

    list.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        const row = document.createElement('div');
        row.className = 'cart-row';

        row.innerHTML = `
            <span>${item.name}</span>

            <div class="qty-controls">
                <button data-action="minus">−</button>
                <span>${item.qty}</span>
                <button data-action="plus">+</button>
            </div>

            <strong>
                ${(item.price * item.qty).toLocaleString('fa-IR')} تومان
            </strong>

            <button data-action="remove">حذف</button>
        `;

        row.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', function () {
                let current = getCart();

                let found = current.find(p => p.id === item.id);

                if (btn.dataset.action === 'plus') {
                    found.qty++;
                }

                if (btn.dataset.action === 'minus') {
                    found.qty = Math.max(1, found.qty - 1);
                }

                if (btn.dataset.action === 'remove') {
                    current = current.filter(p => p.id !== item.id);
                } else {
                    current = current.map(p =>
                        p.id === item.id ? found : p
                    );
                }

                saveCart(current);
                renderCart();
            });
        });

        list.appendChild(row);
    });

    document.getElementById('cart-total').textContent =
        total.toLocaleString('fa-IR') + ' تومان';

    empty.hidden = cart.length !== 0;
    summary.hidden = cart.length === 0;
}

document.addEventListener('DOMContentLoaded', renderCart);