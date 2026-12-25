document.addEventListener('DOMContentLoaded', function () {
    const button = document.getElementById('menu-toggle');
    const nav = document.getElementById('main-nav');

    if (button && nav) {
        button.addEventListener('click', function () {
            nav.classList.toggle('active');
        });
    }
});