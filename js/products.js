
document.addEventListener('DOMContentLoaded', function () {

    // Add products to cart
    document.querySelectorAll('.product-card .add-to-cart')
        .forEach(button => {

            button.addEventListener('click', function () {

                const card = button.closest('.product-card');

                addProductToCart({
                    id: card.dataset.id,
                    name: card.dataset.name,
                    price: Number(card.dataset.price),
                    image: card.querySelector('img').src
                });

            });

        });

    // Product search
    const searchInput = document.getElementById('search');
    const productCards = document.querySelectorAll('.product-card');
    const noResults = document.getElementById('no-results');

    searchInput.addEventListener('input', function () {

        const searchValue = searchInput.value.trim().toLowerCase();
        let foundProducts = 0;

        productCards.forEach(card => {

            const productName = card.dataset.name.toLowerCase();
            const isMatch = productName.includes(searchValue);

            card.style.display = isMatch ? '' : 'none';

            if (isMatch) {
                foundProducts++;
            }

        });

        noResults.hidden = foundProducts > 0;

    });

});
