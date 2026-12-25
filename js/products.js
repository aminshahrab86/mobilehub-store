document.addEventListener('DOMContentLoaded', function () {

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

});