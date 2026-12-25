document.addEventListener('DOMContentLoaded', function () {
    const list = document.getElementById('orders-list');
    const empty = document.getElementById('orders-empty');

    if (!list) return;

    const orders = getOrders().reverse();

    if (orders.length === 0) {
        list.hidden = true;
        empty.hidden = false;
        return;
    }

    list.innerHTML = `
        <table class="orders-table">
            <thead>
                <tr>
                    <th>شماره سفارش</th>
                    <th>تاریخ</th>
                    <th>محصولات</th>
                    <th>مبلغ کل</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(order => `
                    <tr>
                        <td>#${order.id}</td>
                        <td>${order.date}</td>
                        <td>
                            ${order.items.map(item =>
                                item.name + ' (' + item.qty + ')'
                            ).join('، ')}
                        </td>
                        <td>${order.total.toLocaleString('fa-IR')} تومان</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
});