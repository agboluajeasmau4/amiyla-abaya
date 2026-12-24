
/* =========================================
   AMIYLA ABAYA
   SHOP FUNCTIONALITY
========================================= */


/* 1. CONFIGURATION */

const WHATSAPP_NUMBER = "2347081026981";


/* 2. DOM ELEMENTS */

const productGrid = document.getElementById("product-grid");
const productCount = document.getElementById("product-count");

const searchInput = document.getElementById("product-search");
const colorFilter = document.getElementById("color-filter");
const sortFilter = document.getElementById("sort-filter");

const emptyState = document.getElementById("shop-empty");
const resetButton = document.getElementById("reset-filters");

const categoryButtons = document.querySelectorAll(".category-filter");

const productDialog = document.getElementById("product-dialog");
const dialogContent = document.getElementById("dialog-content");
const dialogClose = document.getElementById("dialog-close");


/* 3. STATE */

let activeCategory = "all";
let selectedProduct = null;
let selectedColor = "";
let selectedSize = "";
let selectedQuantity = 1;


/* 4. SAFE TEXT HANDLING */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];

    });

}


/* 5. POPULATE COLOUR FILTER */

function populateColorFilter() {

    const colors = [
        ...new Set(
            products.flatMap(product =>
                product.colors.map(color => color.name)
            )
        )
    ];

    colors.sort();

    colorFilter.innerHTML =
        '<option value="all">All colours</option>';

    colors.forEach(color => {

        const option = document.createElement("option");

        option.value = color;
        option.textContent = color;

        colorFilter.appendChild(option);

    });

}


/* 6. GET FILTERED PRODUCTS */

function getFilteredProducts() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedColor = colorFilter.value;
    const sorting = sortFilter.value;

    let filtered = products.filter(product => {

        const matchesCategory =
            activeCategory === "all" ||
            product.category === activeCategory;

        const searchableText = [
            product.name,
            product.collection,
            product.description,
            product.details
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        const matchesColor =
            selectedColor === "all" ||
            product.colors.some(color =>
                color.name === selectedColor
            );

        return (
            matchesCategory &&
            matchesSearch &&
            matchesColor
        );

    });


    if (sorting === "name-asc") {

        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }

    if (sorting === "name-desc") {

        filtered.sort((a, b) =>
            b.name.localeCompare(a.name)
        );

    }

    if (sorting === "default") {

        filtered.sort((a, b) =>
            Number(b.featured) - Number(a.featured)
        );

    }

    return filtered;

}


/* 7. RENDER PRODUCT CARDS */

function renderProducts() {

    const filteredProducts = getFilteredProducts();

    productCount.textContent =
        `${filteredProducts.length} ${
            filteredProducts.length === 1 ? "piece" : "pieces"
        }`;

    emptyState.hidden = filteredProducts.length > 0;

    productGrid.innerHTML = filteredProducts.map(product => `

        <article class="product-card">

            <button
                class="product-card-image"
                type="button"
                data-product-id="${escapeHTML(product.id)}"
                aria-label="Explore ${escapeHTML(product.name)}">

                <img
                    src="${escapeHTML(product.image)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy">

                ${
                    product.featured
                    ? '<span class="product-card-label">AMIYLA FAVOURITE</span>'
                    : ''
                }

                <span class="product-card-action">
                    Discover this piece ↗
                </span>

            </button>

            <div class="product-card-info">

                <p class="product-card-category">
                    ${escapeHTML(product.collection)}
                </p>

                <h3>${escapeHTML(product.name)}</h3>

                <p class="product-card-description">
                    ${escapeHTML(product.description)}
                </p>

                <button
                    class="product-card-choose"
                    type="button"
                    data-product-id="${escapeHTML(product.id)}">

                    Choose your piece 

                </button>

            </div>

        </article>

    `).join("");

}


/* 8. OPEN PRODUCT DETAILS */

function openProduct(productId) {

    const product = products.find(item =>
        item.id === productId
    );

    if (!product) return;

    selectedProduct = product;
    selectedColor = product.colors[0]?.name || "";
    selectedSize = "";
    selectedQuantity = 1;

    renderProductDialog();

    productDialog.showModal();

}


/* 9. RENDER PRODUCT DIALOG */

function renderProductDialog() {

    const product = selectedProduct;

    if (!product) return;

    const colorOptions = product.colors.map(color => `

        <button
            type="button"
            class="dialog-color-option ${
                selectedColor === color.name ? "active" : ""
            }"
            data-color="${escapeHTML(color.name)}"
            aria-pressed="${selectedColor === color.name}">

            <span
                class="color-dot"
                style="background-color: ${escapeHTML(color.hex)}">
            </span>

            ${escapeHTML(color.name)}

        </button>

    `).join("");


    const sizeOptions = product.sizes.map(size => `

        <button
            type="button"
            class="dialog-size-option ${
                selectedSize === size ? "active" : ""
            }"
            data-size="${escapeHTML(size)}"
            aria-pressed="${selectedSize === size}">

            ${escapeHTML(size)}

        </button>

    `).join("");


    dialogContent.innerHTML = `

<div class="dialog-image">
    <img
        src="${escapeHTML(
            product.colors.find(color => color.name === selectedColor)?.image
            || product.image
        )}"
        alt="${escapeHTML(product.name + ' in ' + selectedColor)}">
</div>



        <div class="dialog-details">

            <p class="dialog-category">
                ${escapeHTML(product.collection)}
            </p>

            <h2>${escapeHTML(product.name)}</h2>

            <p class="dialog-description">
                ${escapeHTML(product.details)}
            </p>


            <p class="dialog-detail-label">
                Choose your colour
            </p>

            <div class="dialog-color-options">
                ${colorOptions}
            </div>


            <p class="dialog-detail-label">
                Select your size
            </p>

            <div class="dialog-size-options">
                ${sizeOptions}
            </div>


            <p class="dialog-detail-label">
                Quantity
            </p>

            <div class="dialog-quantity">

                <input
                    type="number"
                    id="order-quantity"
                    min="1"
                    max="10"
                    
                    value="${selectedQuantity}"
                    aria-label="Quantity">

            </div>


            <button
                type="button"
                class="whatsapp-order-btn"
                id="whatsapp-order">

                Continue on WhatsApp ↗

            </button>


            <p class="dialog-note">
                Your selection will be prepared for WhatsApp.
                AMIYLA will confirm availability and order details with you.
            </p>

        </div>

    `;

}


/* 10. HANDLE PRODUCT SELECTIONS */

dialogContent.addEventListener("click", event => {

    const colorButton = event.target.closest("[data-color]");
    const sizeButton = event.target.closest("[data-size]");

    if (colorButton) {

        selectedColor = colorButton.dataset.color;

        renderProductDialog();

    }

    if (sizeButton) {

        selectedSize = sizeButton.dataset.size;

        renderProductDialog();

    }

});


/* 11. HANDLE QUANTITY */

dialogContent.addEventListener("input", event => {

    if (event.target.id === "order-quantity") {

        const quantity = Number(event.target.value);

        selectedQuantity = Math.min(
            10,
            Math.max(1, Number.isFinite(quantity) ? quantity : 1)
        );

    }

});


/* 12. WHATSAPP ORDER MESSAGE */

function sendWhatsAppOrder() {

    if (!selectedProduct) return;

    if (!selectedColor) {

        alert("Please select your preferred colour.");

        return;

    }

    if (!selectedSize) {

        alert("Please select your preferred size.");

        return;

    }

    const quantityInput =
        document.getElementById("order-quantity");

    selectedQuantity = Math.min(
        10,
        Math.max(1, Number(quantityInput.value) || 1)
    );


    const message = `Hello AMIYLA Abaya! ♡

I've found a piece I'd love to know more about.

Product: ${selectedProduct.name}
Product ID: ${selectedProduct.id}
Collection: ${selectedProduct.collection}
Colour: ${selectedColor}
Size: ${selectedSize}
Quantity: ${selectedQuantity}

Kindly confirm availability and guide me through the ordering process.

Thank you!`;


    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


/* 13. EVENT LISTENERS */


/* Product cards */

productGrid.addEventListener("click", event => {

    const productButton =
        event.target.closest("[data-product-id]");

    if (!productButton) return;

    openProduct(productButton.dataset.productId);

});


/* Category filters */

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(item =>
            item.classList.remove("active")
        );

        button.classList.add("active");

        activeCategory = button.dataset.category;

        renderProducts();

    });

});


/* Search */

searchInput.addEventListener("input", renderProducts);


/* Colour filter */

colorFilter.addEventListener("change", renderProducts);


/* Sorting */

sortFilter.addEventListener("change", renderProducts);


/* Reset filters */

resetButton.addEventListener("click", () => {

    activeCategory = "all";

    searchInput.value = "";
    colorFilter.value = "all";
    sortFilter.value = "default";

    categoryButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.category === "all"
        );

    });

    renderProducts();

});


/* Close dialog */

dialogClose.addEventListener("click", () => {

    productDialog.close();

});


productDialog.addEventListener("click", event => {

    if (event.target === productDialog) {

        productDialog.close();

    }

});


/* WhatsApp */

dialogContent.addEventListener("click", event => {

    if (event.target.closest("#whatsapp-order")) {

        sendWhatsAppOrder();

    }

});


/* 14. INITIALISE */

populateColorFilter();
renderProducts();
