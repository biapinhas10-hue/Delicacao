/* =========================================
   DELÍCACAO
   JAVASCRIPT
========================================= */


/* =========================================
   PRODUTOS
========================================= */

const products = [

    /* =========================
       BARRAS ARTESANAIS
    ========================== */

    {
        id: 1,
        name: "Pistache",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 32.00,
        description: "Chocolate ao leite recheado com creme crocante de pistache.",
        image: "assets/barra de pistache.jpg",
        badge: "MAIS VENDIDO"
    },

    {
        id: 2,
        name: "Morango",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 29.00,
        description: "Combinação de chocolate ao leite e branco com morangos frescos.",
        image: "assets/bara de morango.jpg"
    },

    {
        id: 3,
        name: "Café",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 25.00,
        description: "Chocolate artesanal com café especial.",
        image: "assets/bara de café.jpg"
    },

    {
        id: 4,
        name: "Caramelo Salgado",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 28.00,
        description: "Recheio cremoso de caramelo com toque sutil de flor de sal.",
        image: "assets/bara de caramelo_salgado.jpg"
    },

    {
        id: 5,
        name: "Castanhas",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 26.00,
        description: "Chocolate ao leite crocante com pedaços de castanha de caju.",
        image: "assets/barra de castanhas.jpg"
    },

    {
        id: 6,
        name: "70% Cacau",
        category: "barras",
        categoryName: "Barra Artesanal",
        price: 24.00,
        description: "Chocolate amargo intenso com 70% de cacau.",
        image: "assets/chocolate amargo.jpg"
    },


    /* =========================
       CHOCOLATES TRADICIONAIS
    ========================== */

    {
        id: 7,
        name: "Chocolate ao Leite",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 14.90,
        description: "Cremoso, suave e irresistível.",
        image: "assets/chocolate ao leite.jpg",
        badge: "CLÁSSICO"
    },

    {
        id: 8,
        name: "Chocolate Branco",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 15.80,
        description: "Chocolate branco cremoso e delicado.",
        image: "assets/Chocolate branco.jpg"
    },

    {
        id: 9,
        name: "Meio Amargo",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 17.90,
        description: "Equilíbrio perfeito entre intensidade e doçura.",
        image: "assets/chocolate meio amargo.jpg"
    },

    {
        id: 10,
        name: "70% Cacau",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 19.90,
        description: "Sabor intenso para quem ama cacau.",
        image: "assets/chocolate amargo.jpg"
    },

    {
        id: 11,
        name: "Avelã",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 20.90,
        description: "Chocolate ao leite com pedaços de avelã.",
        image: "assets/chocolate de avela.jpg"
    },

    {
        id: 12,
        name: "Branco com Morango",
        category: "tradicionais",
        categoryName: "Chocolate Tradicional",
        price: 19.50,
        description: "Chocolate branco com morangos selecionados.",
        image: "assets/bara de morango.jpg"
    },


    /* =========================
       TRUFAS
    ========================== */

    {
        id: 13,
        name: "Trufa Tradicional",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 7.50,
        description: "Ganache cremosa envolvida em chocolate.",
        image: "assets/Trufas tradicionais.jpg",
        badge: "NOVO"
    },

    {
        id: 14,
        name: "Trufa de Pistache",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 8.90,
        description: "Ganache de pistache com cobertura crocante.",
        image: "assets/trufasde pistache.jpg"
    },

    {
        id: 15,
        name: "Trufa de Morango",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 8.50,
        description: "Recheio cremoso de morango e chocolate.",
        image: "assets/trufas de morango.jpg"
    },

    {
        id: 16,
        name: "Trufa de Café",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 8.50,
        description: "Chocolate intenso com recheio de café.",
        image: "assets/trufas de café.jpg"
    },

    {
        id: 17,
        name: "Trufa de Caramelo",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 8.90,
        description: "Chocolate recheado com caramelo cremoso.",
        image: "assets/trufa de caramelo.jpg"
    },

    {
        id: 18,
        name: "Trufa de Coco",
        category: "trufas",
        categoryName: "Trufa Artesanal",
        price: 7.90,
        description: "Chocolate com recheio suave de coco.",
        image: "assets/trufas de coco.jpg"
    },


    /* =========================
       KITS E PRESENTES
    ========================== */

    {
        id: 19,
        name: "Caixa Degustação",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 49.90,
        description: "Seleção especial com vários sabores da DelíCacao.",
        image: "assets/caixa degustação.jpg",
        badge: "PRESENTE"
    },

    {
        id: 20,
        name: "Kit Romântico",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 69.90,
        description: "Chocolates especiais para surpreender alguém.",
        image: "assets/kit romantico.jpg"
    },

    {
        id: 21,
        name: "Kit Chocolate Lovers",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 79.90,
        description: "Uma seleção completa para quem ama chocolate.",
        image: "assets/kit chocolate lovers.jpg"
    },

    {
        id: 22,
        name: "Caixa de Trufas",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 59.90,
        description: "Caixa elegante com trufas artesanais variadas.",
        image: "assets/caixa de trufas.jpg"
    },

    {
        id: 23,
        name: "Presente Especial",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 89.90,
        description: "Uma seleção premium para momentos especiais.",
        image: "assets/kit presente.jpg"
    },

    {
        id: 24,
        name: "Kit Pequenos Prazeres",
        category: "kits",
        categoryName: "Kit & Presente",
        price: 39.90,
        description: "Uma pequena caixa cheia de grandes sabores.",
        image: "assets/kit pequenos prazeres.jpg"
    }

];


/* =========================================
   PROCESSO DE PRODUÇÃO
========================================= */

const processSteps = [

    {
        number: "01",
        image: "assets/seleção de graõs_2.jpg",
        title: "Seleção dos ingredientes",
        description: "Os melhores ingredientes!"
    },

    {
        number: "02",
        image: "assets/torra e preparo_2.jpg",
        title: "Torra e preparo",
        description: "Tudo cuidadosamente preparado."
    },

    {
        number: "03",
        image: "assets/temperagem_2.jpg",
        title: "Temperagem",
        description: "Técnica e precisão em cada etapa."
    },

    {
        number: "04",
        image: "assets/Moldagem e recheio_2.jpg",
        title: "Moldagem e recheios",
        description: "Sem desperdício!"
    },

    {
        number: "05",
        image: "assets/Embalagens_2.jpg",
        title: "Embalagens",
        description: "Preocupação com cada cliente."
    }

];


/* =========================================
   VARIÁVEIS
========================================= */

let currentCategory = "todos";

let cart = [];

let favorites = [];

let selectedPayment = "pix";

let selectedInstallments = 1;

let toastTimer;


/* =========================================
   FORMATAÇÃO DE PREÇO
========================================= */

function formatPrice(price) {

    return price.toLocaleString("pt-BR", {

        style: "currency",

        currency: "BRL"

    });

}


/* =========================================
   MOSTRAR PROCESSO DE PRODUÇÃO
========================================= */

function renderProcessSteps() {

    const container =
        document.getElementById("processGrid");

    if (!container) return;

    container.innerHTML =
        processSteps.map(step => `

        <div class="process-step">

            <span
                class="step-number"
                style="
                    display:block;
                    font-weight:bold;
                    margin-bottom:12px;
                    color:#e6ca97;
                "
            >
                ${step.number}
            </span>

            <div
                class="step-icon-box"
                style="
                    width:100px;
                    height:100px;
                    margin:0 auto 18px auto;
                    border-radius:12px;
                    border:2px solid #e6ca97;
                    background:
                    linear-gradient(
                        135deg,
                        #4a2c11 0%,
                        #2b1808 100%
                    );
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    overflow:hidden;
                    box-shadow:
                    0 4px 10px
                    rgba(0,0,0,0.3);
                "
            >

                <img
                    src="${step.image}"
                    alt="${step.title}"
                    style="
                        width:100%;
                        height:100%;
                        object-fit:cover;
                    "
                    onerror="imageError(this)"
                >

            </div>

            <h3
                style="
                    color:#ffffff;
                    margin-bottom:6px;
                "
            >
                ${step.title}
            </h3>

            <p
                style="
                    color:#d1bc9b;
                    font-size:.9rem;
                "
            >
                ${step.description}
            </p>

        </div>

    `).join("");

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}


/* =========================================
   MOSTRAR PRODUTOS
========================================= */

function renderProducts(list = products) {

    const grid =
        document.getElementById("productsGrid");

    if (!grid) return;

    if (list.length === 0) {

        grid.innerHTML = `

            <div class="no-products">

                Nenhum chocolate encontrado 🍫

            </div>

        `;

        return;

    }


    grid.innerHTML =
        list.map(product => {

            const isFavorite =
                favorites.includes(product.id);


            return `

                <article class="product-card">

                    ${
                        product.badge
                        ?
                        `
                        <div class="badge">
                            ${product.badge}
                        </div>
                        `
                        :
                        ""
                    }


                    <div class="product-image">

                        <button
                            class="
                                favorite
                                ${isFavorite ? "active" : ""}
                            "
                            onclick="
                                toggleFavorite(${product.id})
                            "
                            aria-label="Favoritar"
                        >

                            <i
                                data-lucide="heart"
                                ${
                                    isFavorite
                                    ?
                                    'fill="currentColor"'
                                    :
                                    ""
                                }
                            ></i>

                        </button>


                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                            onerror="imageError(this)"
                        >

                    </div>


                    <div class="product-info">

                        <div class="product-category">

                            ${product.categoryName}

                        </div>


                        <h3>

                            ${product.name}

                        </h3>


                        <p class="product-description">

                            ${product.description}

                        </p>


                        <div class="product-bottom">

                            <strong class="price">

                                ${formatPrice(product.price)}

                            </strong>


                            <button
                                class="add-cart"
                                onclick="
                                    addToCart(${product.id})
                                "
                            >

                                + Carrinho

                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join("");


    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

}


/* =========================================
   IMAGEM DE SEGURANÇA
========================================= */

function imageError(image) {

    image.onerror = null;

    image.src =
        "assets/barra de pistache.jpg";

}


/* =========================================
   FILTRAR
========================================= */

function filterProducts(category, button) {

    currentCategory = category;


    document
        .querySelectorAll(".category")
        .forEach(btn => {

            btn.classList.remove("active");

        });


    if (button) {

        button.classList.add("active");

    }


    const searchInput =
        document.getElementById("searchInput");

    const search =
        searchInput
        ?
        searchInput.value
            .toLowerCase()
            .trim()
        :
        "";


    let filtered = products;


    if (category !== "todos") {

        filtered =
            filtered.filter(

                product =>
                    product.category === category

            );

    }


    if (search) {

        filtered =
            filtered.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(search)

                ||

                product.description
                    .toLowerCase()
                    .includes(search)

            );

    }


    renderProducts(filtered);

}


/* =========================================
   PESQUISA
========================================= */

function searchProducts() {

    const searchInput =
        document.getElementById("searchInput");


    if (!searchInput) return;


    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    let filtered = products;


    if (currentCategory !== "todos") {

        filtered =
            filtered.filter(

                product =>
                    product.category ===
                    currentCategory

            );

    }


    if (search) {

        filtered =
            filtered.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(search)

                ||

                product.description
                    .toLowerCase()
                    .includes(search)

                ||

                product.categoryName
                    .toLowerCase()
                    .includes(search)

            );

    }


    renderProducts(filtered);

}


/* =========================================
   FAVORITOS
========================================= */

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                favorite =>
                    favorite !== id
            );

        showToast(
            "Removido dos favoritos ♡"
        );

    } else {

        favorites.push(id);

        showToast(
            "Adicionado aos favoritos ♥"
        );

    }


    searchProducts();

}


/* =========================================
   CARRINHO
========================================= */

function addToCart(id) {

    const product =
        products.find(
            item =>
                item.id === id
        );


    if (!product) return;


    const existing =
        cart.find(
            item =>
                item.id === id
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    updateCart();


    showToast(

        `${product.name} foi adicionado ao carrinho! 🍫`

    );

}


/* =========================================
   ATUALIZAR CARRINHO
========================================= */

function updateCart() {

    const count =
        cart.reduce(

            (total, item) =>
                total + item.quantity,

            0

        );


    const cartCountEl =
        document.getElementById(
            "cart-count"
        );


    if (cartCountEl) {

        cartCountEl.textContent =
            count;

    }


    renderCart();

}


/* =========================================
   RENDERIZAR CARRINHO
========================================= */

function renderCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    const totalElement =
        document.getElementById(
            "cartTotal"
        );


    if (!container) return;


    if (cart.length === 0) {

        container.innerHTML = `

            <div class="cart-empty">

                Seu carrinho está vazio.

                <br><br>

                Que tal escolher um chocolate? 🍫

            </div>

        `;


        if (totalElement) {

            totalElement.textContent =
                "R$ 0,00";

        }


        return;

    }


    container.innerHTML =

        cart.map(item => `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="imageError(this)"
                >

                <div>

                    <h4>
                        ${item.name}
                    </h4>

                    <p>

                        ${item.quantity} ×

                        ${formatPrice(item.price)}

                    </p>

                </div>

                <button
                    class="remove-item"
                    onclick="
                        removeFromCart(${item.id})
                    "
                >

                    Remover

                </button>

            </div>

        `).join("");


    const total =
        cart.reduce(

            (sum, item) =>

                sum +
                item.price *
                item.quantity,

            0

        );


    if (totalElement) {

        totalElement.textContent =
            formatPrice(total);

    }

}


/* =========================================
   REMOVER DO CARRINHO
========================================= */

function removeFromCart(id) {

    cart =
        cart.filter(

            item =>
                item.id !== id

        );


    updateCart();


    showToast(
        "Produto removido do carrinho."
    );

}


/* =========================================
   ABRIR CARRINHO
========================================= */

function openCart() {

    const cartModal =
        document.getElementById(
            "cartModal"
        );


    if (cartModal) {

        cartModal.classList.add("show");

    }


    renderCart();

}


/* =========================================
   FECHAR CARRINHO
========================================= */

function closeCart() {

    const cartModal =
        document.getElementById(
            "cartModal"
        );


    if (cartModal) {

        cartModal.classList.remove("show");

    }

}


/* =========================================
   LOGIN
========================================= */

function openLogin() {

    const loginModal =
        document.getElementById(
            "loginModal"
        );


    if (loginModal) {

        loginModal.classList.add("show");

    }

}


function closeLogin() {

    const loginModal =
        document.getElementById(
            "loginModal"
        );


    if (loginModal) {

        loginModal.classList.remove("show");

    }

}


/* =========================================
   FINALIZAR PEDIDO
========================================= */

function checkout() {

    if (cart.length === 0) {

        showToast(
            "Adicione algum chocolate primeiro 🍫"
        );

        return;

    }


    openPayment();

}


/* =========================================
   TOAST
========================================= */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    if (!toast) return;


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2800);

}


/* =========================================
   FECHAR MODAIS CLICANDO FORA
========================================= */

document.addEventListener(
    "click",
    function(event) {

        const cartModal =
            document.getElementById(
                "cartModal"
            );


        const loginModal =
            document.getElementById(
                "loginModal"
            );


        const paymentModal =
            document.getElementById(
                "paymentModal"
            );


        if (
            event.target ===
            cartModal
        ) {

            closeCart();

        }


        if (
            event.target ===
            loginModal
        ) {

            closeLogin();

        }


        if (
            event.target ===
            paymentModal
        ) {

            closePayment();

        }

    }
);


/* =========================================
   ESC FECHA MODAIS
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeCart();

            closeLogin();

            closePayment();

        }

    }
);


/* =========================================
   SIMULAÇÃO DE PAGAMENTO
========================================= */


/* =========================================
   ABRIR PAGAMENTO
========================================= */

function openPayment() {

    if (cart.length === 0) {

        showToast(
            "Adicione algum chocolate primeiro 🍫"
        );

        return;

    }


    let paymentModal =
        document.getElementById(
            "paymentModal"
        );


    if (!paymentModal) {

        createPaymentModal();

        paymentModal =
            document.getElementById(
                "paymentModal"
            );

    }


    if (paymentModal) {

        paymentModal.classList.add(
            "show"
        );

    }


    updatePaymentSummary();

}


/* =========================================
   CRIAR MODAL DE PAGAMENTO
========================================= */

function createPaymentModal() {

    const modal =
        document.createElement(
            "div"
        );


    modal.id =
        "paymentModal";


    modal.className =
        "payment-modal";


    modal.innerHTML = `

        <div class="payment-box">

            <button
                class="payment-close"
                onclick="closePayment()"
            >
                ×
            </button>


            <div class="payment-header">

                <span class="payment-icon">
                    🛍️
                </span>

                <div>

                    <h2>
                        Finalizar pedido
                    </h2>

                    <p>
                        Escolha a forma de pagamento
                    </p>

                </div>

            </div>


            <div class="payment-summary">

                <h3>
                    Resumo do pedido
                </h3>

                <div id="paymentProducts"></div>

                <div class="payment-total">

                    <span>
                        Total
                    </span>

                    <strong id="paymentTotal">
                        R$ 0,00
                    </strong>

                </div>

            </div>


            <div class="payment-method-section">

                <h3>
                    Forma de pagamento
                </h3>


                <div class="payment-methods">


                    <button
                        class="payment-method active"
                        onclick="
                            selectPayment(
                                'pix',
                                this
                            )
                        "
                    >

                        <span>
                            📱
                        </span>

                        <div>

                            <strong>
                                Pix
                            </strong>

                            <small>
                                Aprovação imediata
                            </small>

                        </div>

                    </button>


                    <button
                        class="payment-method"
                        onclick="
                            selectPayment(
                                'credito',
                                this
                            )
                        "
                    >

                        <span>
                            💳
                        </span>

                        <div>

                            <strong>
                                Cartão de crédito
                            </strong>

                            <small>
                                Parcele sua compra
                            </small>

                        </div>

                    </button>


                    <button
                        class="payment-method"
                        onclick="
                            selectPayment(
                                'debito',
                                this
                            )
                        "
                    >

                        <span>
                            💳
                        </span>

                        <div>

                            <strong>
                                Cartão de débito
                            </strong>

                            <small>
                                Pagamento à vista
                            </small>

                        </div>

                    </button>


                    <button
                        class="payment-method"
                        onclick="
                            selectPayment(
                                'boleto',
                                this
                            )
                        "
                    >

                        <span>
                            🧾
                        </span>

                        <div>

                            <strong>
                                Boleto bancário
                            </strong>

                            <small>
                                Vencimento em 3 dias
                            </small>

                        </div>

                    </button>

                </div>

            </div>


            <div
                id="paymentForm"
                class="payment-form"
            ></div>


            <button
                class="finish-payment"
                onclick="
                    processPayment()
                "
            >

                🔒 Finalizar compra

            </button>


            <p class="payment-security">

                🔐 Compra segura e protegida

            </p>

        </div>

    `;


    document.body.appendChild(
        modal
    );


    renderPaymentForm();

}


/* =========================================
   RESUMO DO PAGAMENTO
========================================= */

function updatePaymentSummary() {

    const productsContainer =
        document.getElementById(
            "paymentProducts"
        );


    const totalElement =
        document.getElementById(
            "paymentTotal"
        );


    if (!productsContainer) return;


    productsContainer.innerHTML =

        cart.map(item => `

            <div class="payment-product">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="imageError(this)"
                >

                <div>

                    <strong>
                        ${item.name}
                    </strong>

                    <small>
                        ${item.quantity}
                        ×
                        ${formatPrice(item.price)}
                    </small>

                </div>

                <span>

                    ${formatPrice(
                        item.price *
                        item.quantity
                    )}

                </span>

            </div>

        `).join("");


    const total =
        cart.reduce(

            (sum, item) =>
                sum +
                item.price *
                item.quantity,

            0

        );


    if (totalElement) {

        totalElement.textContent =
            formatPrice(total);

    }

}


/* =========================================
   SELECIONAR PAGAMENTO
========================================= */

function selectPayment(
    method,
    button
) {

    selectedPayment =
        method;


    document
        .querySelectorAll(
            ".payment-method"
        )
        .forEach(item => {

            item.classList.remove(
                "active"
            );

        });


    if (button) {

        button.classList.add(
            "active"
        );

    }


    renderPaymentForm();

}


/* =========================================
   FORMULÁRIO DE PAGAMENTO
========================================= */

function renderPaymentForm() {

    const form =
        document.getElementById(
            "paymentForm"
        );


    if (!form) return;


    /* =========================
       PIX
    ========================== */

    if (
        selectedPayment ===
        "pix"
    ) {

        form.innerHTML = `

            <div class="pix-payment">

                <div class="pix-icon">
                    📱
                </div>

                <h3>
                    Pagamento via Pix
                </h3>

                <p>
                    Ao finalizar, será gerado
                    um código Pix para simulação.
                </p>

                <div class="fake-qr">

                    <div>
                        ▦
                    </div>

                </div>

                <div class="pix-code">

                    <span>
                        Código Pix
                    </span>

                    <input
                        type="text"
                        value="00020126580014BR.GOV.BCB.PIX"
                        readonly
                    >

                    <button
                        onclick="
                            copyPixCode()
                        "
                    >
                        Copiar
                    </button>

                </div>

            </div>

        `;

        return;

    }


    /* =========================
       CARTÃO
    ========================== */

    if (

        selectedPayment ===
        "credito"

        ||

        selectedPayment ===
        "debito"

    ) {

        form.innerHTML = `

            <div class="card-payment">

                <div class="form-group">

                    <label>
                        Número do cartão
                    </label>

                    <input
                        type="text"
                        id="cardNumber"
                        placeholder="0000 0000 0000 0000"
                        maxlength="19"
                        oninput="
                            formatCardNumber(this)
                        "
                    >

                </div>


                <div class="form-group">

                    <label>
                        Nome no cartão
                    </label>

                    <input
                        type="text"
                        id="cardName"
                        placeholder="NOME COMPLETO"
                    >

                </div>


                <div class="card-row">

                    <div class="form-group">

                        <label>
                            Validade
                        </label>

                        <input
                            type="text"
                            id="cardExpiry"
                            placeholder="MM/AA"
                            maxlength="5"
                            oninput="
                                formatExpiry(this)
                            "
                        >

                    </div>


                    <div class="form-group">

                        <label>
                            CVV
                        </label>

                        <input
                            type="text"
                            id="cardCVV"
                            placeholder="123"
                            maxlength="4"
                            inputmode="numeric"
                        >

                    </div>

                </div>


                ${
                    selectedPayment ===
                    "credito"

                    ?

                    `

                    <div class="form-group">

                        <label>
                            Parcelamento
                        </label>

                        <select
                            id="installments"
                            onchange="
                                updateInstallments()
                            "
                        >

                            <option value="1">
                                1x sem juros
                            </option>

                            <option value="2">
                                2x sem juros
                            </option>

                            <option value="3">
                                3x sem juros
                            </option>

                            <option value="4">
                                4x sem juros
                            </option>

                            <option value="5">
                                5x sem juros
                            </option>

                            <option value="6">
                                6x sem juros
                            </option>

                        </select>

                    </div>

                    `

                    :

                    ""

                }

            </div>

        `;

        return;

    }


    /* =========================
       BOLETO
    ========================== */

    if (
        selectedPayment ===
        "boleto"
    ) {

        form.innerHTML = `

            <div class="boleto-payment">

                <div class="boleto-icon">
                    🧾
                </div>

                <h3>
                    Pagamento via boleto
                </h3>

                <p>
                    O boleto será gerado após
                    a confirmação do pedido.
                </p>


                <div class="boleto-info">

                    <div>

                        <span>
                            Vencimento
                        </span>

                        <strong>
                            3 dias
                        </strong>

                    </div>


                    <div>

                        <span>
                            Valor
                        </span>

                        <strong id="boletoTotal">
                            R$ 0,00
                        </strong>

                    </div>

                </div>

            </div>

        `;


        const total =
            cart.reduce(

                (sum, item) =>
                    sum +
                    item.price *
                    item.quantity,

                0

            );


        const boletoTotal =
            document.getElementById(
                "boletoTotal"
            );


        if (boletoTotal) {

            boletoTotal.textContent =
                formatPrice(total);

        }

    }

}


/* =========================================
   FORMATAR CARTÃO
========================================= */

function formatCardNumber(input) {

    let value =
        input.value
            .replace(/\D/g, "")
            .substring(0, 16);


    value =
        value
            .replace(
                /(.{4})/g,
                "$1 "
            )
            .trim();


    input.value =
        value;

}


/* =========================================
   FORMATAR VALIDADE
========================================= */

function formatExpiry(input) {

    let value =
        input.value
            .replace(/\D/g, "")
            .substring(0, 4);


    if (
        value.length >= 3
    ) {

        value =
            value.substring(0, 2)
            +
            "/"
            +
            value.substring(2);

    }


    input.value =
        value;

}


/* =========================================
   ATUALIZAR PARCELAMENTO
========================================= */

function updateInstallments() {

    const select =
        document.getElementById(
            "installments"
        );


    if (!select) return;


    selectedInstallments =
        Number(
            select.value
        );


    const total =
        cart.reduce(

            (sum, item) =>
                sum +
                item.price *
                item.quantity,

            0

        );


    showToast(

        `${selectedInstallments}x de ${formatPrice(
            total /
            selectedInstallments
        )}`

    );

}


/* =========================================
   COPIAR PIX
========================================= */

function copyPixCode() {

    const input =
        document.querySelector(
            ".pix-code input"
        );


    if (!input) return;


    if (
        navigator.clipboard
    ) {

        navigator.clipboard
            .writeText(
                input.value
            )
            .then(() => {

                showToast(
                    "Código Pix copiado! 📱"
                );

            })
            .catch(() => {

                input.select();

                showToast(
                    "Selecione e copie o código Pix."
                );

            });

    } else {

        input.select();

        showToast(
            "Selecione e copie o código Pix."
        );

    }

}


/* =========================================
   VALIDAR PAGAMENTO
========================================= */

function validatePayment() {


    /* =========================
       CARTÃO
    ========================== */

    if (

        selectedPayment ===
        "credito"

        ||

        selectedPayment ===
        "debito"

    ) {

        const cardNumber =
            document.getElementById(
                "cardNumber"
            );


        const cardName =
            document.getElementById(
                "cardName"
            );


        const expiry =
            document.getElementById(
                "cardExpiry"
            );


        const cvv =
            document.getElementById(
                "cardCVV"
            );


        if (

            !cardNumber
            ||
            !cardName
            ||
            !expiry
            ||
            !cvv

        ) {

            return false;

        }


        if (

            cardNumber.value
                .replace(/\D/g, "")
                .length < 13

        ) {

            showToast(
                "Digite um número de cartão válido."
            );


            cardNumber.focus();


            return false;

        }


        if (

            cardName.value
                .trim()
                .length < 3

        ) {

            showToast(
                "Digite o nome do titular."
            );


            cardName.focus();


            return false;

        }


        if (

            expiry.value.length !== 5

        ) {

            showToast(
                "Digite uma validade válida."
            );


            expiry.focus();


            return false;

        }


        if (

            cvv.value.length < 3

        ) {

            showToast(
                "Digite o CVV."
            );


            cvv.focus();


            return false;

        }

    }


    return true;

}


/* =========================================
   PROCESSAR PAGAMENTO
========================================= */

function processPayment() {

    if (
        cart.length === 0
    ) {

        showToast(
            "Seu carrinho está vazio."
        );

        return;

    }


    if (
        !validatePayment()
    ) {

        return;

    }


    const button =
        document.querySelector(
            ".finish-payment"
        );


    if (button) {

        button.disabled =
            true;


        button.innerHTML =
            "⏳ Processando...";

    }


    setTimeout(

        () => {

            showPaymentSuccess();

        },

        1800

    );

}


/* =========================================
   PAGAMENTO APROVADO
========================================= */

function showPaymentSuccess() {

    const modal =
        document.getElementById(
            "paymentModal"
        );


    if (!modal) return;


    const orderNumber =
        "DC"
        +
        Math.floor(
            100000
            +
            Math.random()
            *
            900000
        );


    const total =
        cart.reduce(

            (sum, item) =>
                sum +
                item.price *
                item.quantity,

            0

        );


    let paymentName =
        "Pix";


    if (
        selectedPayment ===
        "credito"
    ) {

        paymentName =
            "Cartão de crédito";

    }


    if (
        selectedPayment ===
        "debito"
    ) {

        paymentName =
            "Cartão de débito";

    }


    if (
        selectedPayment ===
        "boleto"
    ) {

        paymentName =
            "Boleto bancário";

    }


    modal.innerHTML = `

        <div
            class="
                payment-box
                success-payment
            "
        >

            <div class="success-animation">

                ✓

            </div>


            <h2>

                Pedido realizado! 🎉

            </h2>


            <p>

                Obrigado por comprar na
                <strong>
                    DelíCacao
                </strong>!

            </p>


            <div class="order-number">

                <span>
                    Número do pedido
                </span>

                <strong>
                    #${orderNumber}
                </strong>

            </div>


            <div class="success-details">

                <div>

                    <span>
                        Pagamento
                    </span>

                    <strong>
                        ${paymentName}
                    </strong>

                </div>


                <div>

                    <span>
                        Total
                    </span>

                    <strong>
                        ${formatPrice(total)}
                    </strong>

                </div>

            </div>


            ${
                selectedPayment ===
                "pix"

                ?

                `

                <div class="success-message">

                    📱

                    <p>

                        Para esta simulação,
                        considere o Pix como
                        aprovado imediatamente.

                    </p>

                </div>

                `

                :

                ""

            }


            ${
                selectedPayment ===
                "boleto"

                ?

                `

                <div class="success-message">

                    🧾

                    <p>

                        Boleto gerado com
                        vencimento em 3 dias.

                    </p>


                    <button
                        onclick="
                            downloadFakeBoleto(
                                '${orderNumber}',
                                ${total}
                            )
                        "
                    >

                        📄 Ver boleto

                    </button>

                </div>

                `

                :

                ""

            }


            <button
                class="success-button"
                onclick="
                    finishOrder()
                "
            >

                Continuar

            </button>

        </div>

    `;

}


/* =========================================
   FINALIZAR PEDIDO
========================================= */

function finishOrder() {

    cart = [];

    updateCart();

    closePayment();


    showToast(
        "Obrigado pela compra! 🍫❤️"
    );

}


/* =========================================
   FECHAR PAGAMENTO
========================================= */

function closePayment() {

    const modal =
        document.getElementById(
            "paymentModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }

}


/* =========================================
   BOLETO SIMULADO
========================================= */

function downloadFakeBoleto(
    orderNumber,
    total
) {

    const boletoWindow =
        window.open(
            "",
            "_blank"
        );


    if (!boletoWindow) {

        showToast(
            "Permita pop-ups para visualizar o boleto."
        );

        return;

    }


    boletoWindow.document.write(`

        <html>

        <head>

            <title>
                Boleto DelíCacao
            </title>

            <style>

                body {

                    font-family:
                        Arial,
                        sans-serif;

                    padding:40px;

                    background:#f5f1ea;

                }


                .boleto {

                    max-width:700px;

                    margin:auto;

                    background:white;

                    padding:35px;

                    border-radius:15px;

                }


                h1 {

                    color:#4a2c11;

                }


                .barcode {

                    font-size:30px;

                    letter-spacing:5px;

                    margin-top:30px;

                    padding:20px;

                    border-top:
                        2px solid #222;

                    border-bottom:
                        2px solid #222;

                }

            </style>

        </head>


        <body>

            <div class="boleto">

                <h1>
                    🍫 DelíCacao
                </h1>

                <h2>
                    Boleto de pagamento
                </h2>

                <p>

                    Pedido:

                    <strong>
                        #${orderNumber}
                    </strong>

                </p>

                <p>

                    Valor:

                    <strong>
                        ${formatPrice(total)}
                    </strong>

                </p>

                <p>

                    Vencimento:

                    <strong>
                        3 dias
                    </strong>

                </p>


                <div class="barcode">

                    ||| || |||| ||| || ||||

                </div>


                <p>

                    Este boleto é apenas uma
                    simulação para demonstração
                    do site.

                </p>

            </div>

        </body>

        </html>

    `);


    boletoWindow.document.close();

}


/* =========================================
   CSS AUTOMÁTICO DO PAGAMENTO
========================================= */

const paymentStyle =
    document.createElement(
        "style"
    );


paymentStyle.textContent = `

.payment-modal {

    position:fixed;

    inset:0;

    background:
        rgba(20,10,5,.75);

    display:flex;

    align-items:center;

    justify-content:center;

    padding:20px;

    z-index:9999;

    opacity:0;

    visibility:hidden;

    transition:.3s;

    overflow-y:auto;

}


.payment-modal.show {

    opacity:1;

    visibility:visible;

}


.payment-box {

    width:100%;

    max-width:720px;

    max-height:92vh;

    overflow-y:auto;

    background:
        linear-gradient(
            145deg,
            #fffdf9,
            #f8f1e7
        );

    border-radius:22px;

    padding:30px;

    position:relative;

    box-shadow:
        0 25px 80px
        rgba(0,0,0,.35);

}


.payment-close {

    position:absolute;

    right:20px;

    top:15px;

    border:none;

    background:transparent;

    font-size:32px;

    cursor:pointer;

}


.payment-header {

    display:flex;

    gap:15px;

    align-items:center;

    margin-bottom:25px;

}


.payment-icon {

    width:55px;

    height:55px;

    border-radius:15px;

    display:flex;

    align-items:center;

    justify-content:center;

    background:#4a2c11;

    font-size:25px;

}


.payment-header h2 {

    margin:0;

    color:#3b2110;

}


.payment-header p {

    margin:5px 0 0;

    color:#806a57;

}


.payment-summary {

    background:white;

    padding:20px;

    border-radius:15px;

    margin-bottom:25px;

}


.payment-summary h3 {

    margin-top:0;

}


.payment-product {

    display:flex;

    align-items:center;

    gap:12px;

    padding:10px 0;

    border-bottom:
        1px solid #eee;

}


.payment-product img {

    width:55px;

    height:55px;

    object-fit:cover;

    border-radius:10px;

}


.payment-product div {

    flex:1;

}


.payment-product strong,
.payment-product small {

    display:block;

}


.payment-product small {

    color:#8a7564;

    margin-top:4px;

}


.payment-total {

    display:flex;

    justify-content:space-between;

    align-items:center;

    padding-top:15px;

    font-size:18px;

}


.payment-total strong {

    font-size:22px;

    color:#4a2c11;

}


.payment-method-section h3 {

    margin-bottom:12px;

}


.payment-methods {

    display:grid;

    grid-template-columns:
        repeat(2,1fr);

    gap:10px;

}


.payment-method {

    display:flex;

    align-items:center;

    gap:12px;

    padding:15px;

    border:
        2px solid #eadfd2;

    border-radius:14px;

    background:white;

    cursor:pointer;

    text-align:left;

    transition:.2s;

}


.payment-method:hover {

    border-color:#b99365;

}


.payment-method.active {

    border-color:#4a2c11;

    background:#f6ede2;

}


.payment-method > span {

    font-size:25px;

}


.payment-method strong,
.payment-method small {

    display:block;

}


.payment-method small {

    margin-top:4px;

    color:#8b7767;

}


.payment-form {

    margin-top:20px;

}


.form-group {

    margin-bottom:15px;

}


.form-group label {

    display:block;

    margin-bottom:7px;

    font-weight:600;

    color:#4a2c11;

}


.form-group input,
.form-group select {

    width:100%;

    box-sizing:border-box;

    padding:13px 14px;

    border:
        1px solid #d9c8b6;

    border-radius:10px;

    background:white;

    font-size:15px;

    outline:none;

}


.form-group input:focus,
.form-group select:focus {

    border-color:#4a2c11;

}


.card-row {

    display:grid;

    grid-template-columns:
        1fr 1fr;

    gap:15px;

}


.finish-payment {

    width:100%;

    margin-top:20px;

    padding:16px;

    border:none;

    border-radius:13px;

    background:#4a2c11;

    color:white;

    font-size:16px;

    font-weight:bold;

    cursor:pointer;

}


.finish-payment:hover {

    background:#321706;

}


.finish-payment:disabled {

    opacity:.7;

    cursor:wait;

}


.payment-security {

    text-align:center;

    color:#8b7767;

    font-size:13px;

    margin-bottom:0;

}


.pix-payment,
.boleto-payment {

    text-align:center;

    background:white;

    padding:25px;

    border-radius:15px;

}


.pix-icon,
.boleto-icon {

    font-size:40px;

}


.pix-payment h3,
.boleto-payment h3 {

    color:#4a2c11;

}


.fake-qr {

    width:150px;

    height:150px;

    margin:20px auto;

    background:
        repeating-linear-gradient(
            45deg,
            #111 0px,
            #111 4px,
            #fff 4px,
            #fff 8px
        );

    display:flex;

    align-items:center;

    justify-content:center;

    border:10px solid white;

    box-shadow:
        0 0 0 1px #ddd;

}


.fake-qr div {

    font-size:65px;

    background:white;

    padding:8px;

}


.pix-code {

    display:flex;

    flex-wrap:wrap;

    gap:8px;

    text-align:left;

}


.pix-code span {

    width:100%;

    font-weight:bold;

}


.pix-code input {

    flex:1;

    min-width:150px;

    padding:12px;

    border:
        1px solid #ddd;

    border-radius:8px;

}


.pix-code button {

    border:none;

    padding:12px 18px;

    border-radius:8px;

    background:#4a2c11;

    color:white;

    cursor:pointer;

}


.boleto-info {

    display:grid;

    grid-template-columns:
        1fr 1fr;

    gap:10px;

    margin-top:20px;

}


.boleto-info div {

    background:#f7f0e8;

    padding:15px;

    border-radius:10px;

}


.boleto-info span,
.boleto-info strong {

    display:block;

}


.boleto-info span {

    color:#8a7564;

    margin-bottom:5px;

}


.success-payment {

    text-align:center;

    padding:45px 30px;

}


.success-animation {

    width:90px;

    height:90px;

    margin:0 auto 20px;

    border-radius:50%;

    background:#4a2c11;

    color:white;

    display:flex;

    align-items:center;

    justify-content:center;

    font-size:50px;

}


.success-payment h2 {

    color:#4a2c11;

    font-size:28px;

}


.order-number {

    background:white;

    border-radius:13px;

    padding:18px;

    margin:25px 0;

}


.order-number span {

    display:block;

    color:#8b7767;

    margin-bottom:5px;

}


.order-number strong {

    color:#4a2c11;

    font-size:24px;

}


.success-details {

    display:grid;

    grid-template-columns:
        1fr 1fr;

    gap:12px;

}


.success-details div {

    background:white;

    padding:15px;

    border-radius:12px;

}


.success-details span,
.success-details strong {

    display:block;

}


.success-details span {

    color:#8b7767;

    margin-bottom:5px;

}


.success-message {

    margin-top:20px;

    background:#f6ede2;

    border-radius:13px;

    padding:18px;

}


.success-message button {

    border:none;

    background:#4a2c11;

    color:white;

    padding:10px 20px;

    border-radius:8px;

    cursor:pointer;

}


.success-button {

    width:100%;

    border:none;

    background:#4a2c11;

    color:white;

    padding:15px;

    border-radius:12px;

    margin-top:25px;

    font-size:16px;

    font-weight:bold;

    cursor:pointer;

}


@media (max-width:600px) {

    .payment-box {

        padding:20px;

    }


    .payment-methods {

        grid-template-columns:1fr;

    }


    .card-row {

        grid-template-columns:1fr;

        gap:0;

    }


    .success-details {

        grid-template-columns:1fr;

    }

}

`;


document.head.appendChild(
    paymentStyle
);


/* =========================================
   INICIALIZAÇÃO
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        renderProcessSteps();

        renderProducts();

        updateCart();


        if (
            typeof lucide !==
            "undefined"
        ) {

            lucide.createIcons();

        }

    }
);

/* =========================================
   SISTEMA DE LOGIN E CADASTRO
========================================= */


/* =========================================
   BANCO DE USUÁRIOS
========================================= */

function getUsers() {

    const users =
        localStorage.getItem("delicacao_users");

    if (!users) {
        return [];
    }

    try {

        return JSON.parse(users);

    } catch (error) {

        return [];

    }

}


/* =========================================
   SALVAR USUÁRIOS
========================================= */

function saveUsers(users) {

    localStorage.setItem(
        "delicacao_users",
        JSON.stringify(users)
    );

}


/* =========================================
   MOSTRAR CADASTRO
========================================= */

function showRegister() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    if (loginForm) {
        loginForm.style.display = "none";
    }

    if (registerForm) {
        registerForm.style.display = "block";
    }

}


/* =========================================
   MOSTRAR LOGIN
========================================= */

function showLogin() {

    const loginForm =
        document.getElementById("loginForm");

    const registerForm =
        document.getElementById("registerForm");

    if (loginForm) {
        loginForm.style.display = "block";
    }

    if (registerForm) {
        registerForm.style.display = "none";
    }

}


/* =========================================
   CADASTRAR USUÁRIO
========================================= */

function registerUser(event) {

    event.preventDefault();


    const name =
        document
            .getElementById("registerName")
            .value
            .trim();


    const email =
        document
            .getElementById("registerEmail")
            .value
            .trim()
            .toLowerCase();


    const password =
        document
            .getElementById("registerPassword")
            .value;


    const confirmPassword =
        document
            .getElementById("registerPasswordConfirm")
            .value;


    /* VALIDAR NOME */

    if (name.length < 3) {

        showToast(
            "Digite seu nome completo."
        );

        return;

    }


    /* VALIDAR SENHA */

    if (password.length < 6) {

        showToast(
            "A senha deve ter pelo menos 6 caracteres."
        );

        return;

    }


    /* CONFIRMAR SENHA */

    if (password !== confirmPassword) {

        showToast(
            "As senhas não são iguais."
        );

        return;

    }


    /* PEGAR USUÁRIOS */

    const users = getUsers();


    /* VERIFICAR E-MAIL */

    const emailExists =
        users.some(
            user =>
                user.email === email
        );


    if (emailExists) {

        showToast(
            "Este e-mail já está cadastrado."
        );

        return;

    }


    /* CRIAR USUÁRIO */

    const newUser = {

        id:
            Date.now(),

        name:
            name,

        email:
            email,

        password:
            password,

        createdAt:
            new Date().toISOString()

    };


    users.push(newUser);


    saveUsers(users);


    /* LOGIN AUTOMÁTICO */

    localStorage.setItem(
        "delicacao_logged_user",
        JSON.stringify({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        })
    );


    showToast(
        `Conta criada com sucesso! Bem-vindo(a), ${name}! 🍫`
    );


    /* LIMPAR FORMULÁRIO */

    document
        .querySelector("#registerForm form")
        .reset();


    /* FECHAR MODAL */

    setTimeout(() => {

        closeLogin();

        updateLoginButton();

    }, 1200);

}


/* =========================================
   LOGIN
========================================= */

function loginUser(event) {

    event.preventDefault();


    const email =
        document
            .getElementById("loginEmail")
            .value
            .trim()
            .toLowerCase();


    const password =
        document
            .getElementById("loginPassword")
            .value;


    const users = getUsers();


    /* PROCURAR USUÁRIO */

    const user =
        users.find(
            user =>
                user.email === email &&
                user.password === password
        );


    /* LOGIN INCORRETO */

    if (!user) {

        showToast(
            "E-mail ou senha incorretos."
        );

        return;

    }


    /* SALVAR SESSÃO */

    localStorage.setItem(
        "delicacao_logged_user",
        JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        })
    );


    showToast(
        `Bem-vindo(a) de volta, ${user.name}! 🍫`
    );


    document
        .querySelector("#loginForm form")
        .reset();


    setTimeout(() => {

        closeLogin();

        updateLoginButton();

    }, 1200);

}


/* =========================================
   VERIFICAR USUÁRIO LOGADO
========================================= */

function getLoggedUser() {

    const user =
        localStorage.getItem(
            "delicacao_logged_user"
        );


    if (!user) {
        return null;
    }


    try {

        return JSON.parse(user);

    } catch (error) {

        localStorage.removeItem(
            "delicacao_logged_user"
        );

        return null;

    }

}


/* =========================================
   SAIR DA CONTA
========================================= */

function logoutUser() {

    localStorage.removeItem(
        "delicacao_logged_user"
    );


    showToast(
        "Você saiu da sua conta."
    );


    updateLoginButton();

}


/* =========================================
   ATUALIZAR BOTÃO DO CABEÇALHO
========================================= */

function updateLoginButton() {

    const user =
        getLoggedUser();


    /*
       Procura alguns nomes comuns
       de botão de login no seu HTML.
    */

    const loginButton =
        document.getElementById("loginButton");


    if (!loginButton) {
        return;
    }


    if (user) {

        loginButton.innerHTML = `
            <span>Olá, ${user.name.split(" ")[0]}</span>
        `;

        loginButton.onclick =
            function() {

                showUserMenu();

            };

    } else {

        loginButton.innerHTML = `
            <span>Entrar</span>
        `;

        loginButton.onclick =
            function() {

                openLogin();

            };

    }

}


/* =========================================
   MENU DO USUÁRIO
========================================= */

function showUserMenu() {

    const user =
        getLoggedUser();


    if (!user) {

        openLogin();

        return;

    }


    const choice =
        confirm(
            `Olá, ${user.name}! 👋\n\n` +
            `E-mail: ${user.email}\n\n` +
            `Deseja sair da sua conta?`
        );


    if (choice) {

        logoutUser();

    }

}


/* =========================================
   MOSTRAR / ESCONDER SENHA
========================================= */

function togglePassword(
    inputId,
    button
) {

    const input =
        document.getElementById(inputId);


    if (!input) {
        return;
    }


    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";

    } else {

        input.type = "password";

        button.textContent = "👁";

    }

}


/* =========================================
   VERIFICAR LOGIN AO ABRIR O SITE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateLoginButton();

    }
);