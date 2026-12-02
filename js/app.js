const productList = document.querySelector("#product-list");

async function loadProducts() {
    try {
        const response = await fetch("data/catalog.csv");

        if (!response.ok) {
            throw new Error("Не удалось загрузить каталог");
        }

        const csv = await response.text();
        const rows = csv.trim().split("\n");
        const products = rows.slice(1).map(row => {
            const [id, name, category, price, description, image] =
                row.split(",");

            return {
                id,
                name,
                category,
                price: Number(price),
                description,
                image
            };
        });

        renderProducts(products);

    } catch (error) {
        productList.innerHTML =
            "<p>Не удалось загрузить товары. Попробуйте позже.</p>";

        console.error(error);
    }
}

function renderProducts(products) {
    if (products.length === 0) {
        productList.innerHTML = "<p>Товары не найдены.</p>";
        return;
    }

    productList.innerHTML = products.map(product => `
        <article class="product-card">
            <img
                class="product-card__image"
                src="images/${product.image}"
                alt="${product.name}"
            >

            <div class="product-card__content">
                <span class="product-card__category">
                    ${product.category}
                </span>

                <h3 class="product-card__title">
                    ${product.name}
                </h3>

                <p class="product-card__description">
                    ${product.description}
                </p>

                <div class="product-card__bottom">
                    <span class="product-card__price">
                        ${product.price.toFixed(2)} €
                    </span>
                </div>
            </div>
        </article>
    `).join("");
}

loadProducts();