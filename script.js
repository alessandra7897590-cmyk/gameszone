/* ========================================
   GAMEZONE - JAVASCRIPT
======================================== */


/* ========================================
   ELEMENTOS DO CARRINHO
======================================== */

const cartButton = document.getElementById("cart-button");

const cart = document.getElementById("cart");

const closeCart = document.getElementById("close-cart");

const cartOverlay = document.getElementById("cart-overlay");

const cartItems = document.getElementById("cart-items");

const cartCount = document.getElementById("cart-count");

const cartTotal = document.getElementById("cart-total");

const addCartButtons = document.querySelectorAll(".add-cart");

const checkoutButton = document.getElementById("checkout-button");


/* ========================================
   ARRAY DO CARRINHO
======================================== */

const cartProducts = [];


/* ========================================
   FORMATAR PREÇO
======================================== */

function formatPrice(price) {

    return price.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}


/* ========================================
   ABRIR CARRINHO
======================================== */

function openCart() {

    if (cart) {

        cart.classList.add("active");

    }

    if (cartOverlay) {

        cartOverlay.classList.add("active");

    }

}


/* ========================================
   FECHAR CARRINHO
======================================== */

function closeCartPanel() {

    if (cart) {

        cart.classList.remove("active");

    }

    if (cartOverlay) {

        cartOverlay.classList.remove("active");

    }

}


/* ========================================
   BOTÃO ABRIR CARRINHO
======================================== */

if (cartButton) {

    cartButton.addEventListener(
        "click",
        openCart
    );

}


/* ========================================
   BOTÃO FECHAR CARRINHO
======================================== */

if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartPanel
    );

}


/* ========================================
   FECHAR AO CLICAR NO OVERLAY
======================================== */

if (cartOverlay) {

    cartOverlay.addEventListener(
        "click",
        closeCartPanel
    );

}


/* ========================================
   ADICIONAR PRODUTOS
======================================== */

addCartButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            /*
             * Procura primeiro o card com
             * a classe product-card.
             */

            let productCard =
                button.closest(".product-card");


            /*
             * Se não encontrar, procura
             * a classe produto.
             */

            if (!productCard) {

                productCard =
                    button.closest(".produto");

            }


            /*
             * Se ainda não encontrar,
             * mostra erro no console.
             */

            if (!productCard) {

                console.error(
                    "Card do produto não encontrado."
                );

                return;

            }


            /*
             * Pega o nome e preço do produto.
             */

            let productName =
                productCard.dataset.name;

            let productPrice =
                Number(
                    productCard.dataset.price
                );


            /*
             * Caso os dados estejam diretamente
             * no botão.
             */

            if (!productName) {

                productName =
                    button.dataset.name;

            }

            if (!productPrice) {

                productPrice =
                    Number(
                        button.dataset.price
                    );

            }


            /*
             * Verificação.
             */

            if (
                !productName ||
                isNaN(productPrice) ||
                productPrice <= 0
            ) {

                console.error(
                    "Nome ou preço do produto inválido."
                );

                return;

            }


            /*
             * Cria o produto.
             */

            const product = {

                name: productName,

                price: productPrice

            };


            /*
             * Adiciona ao carrinho.
             */

            cartProducts.push(product);


            /*
             * Atualiza o carrinho.
             */

            updateCart();


            /*
             * Abre o carrinho.
             */

            openCart();

        }
    );

});


/* ========================================
   ATUALIZAR CARRINHO
======================================== */

function updateCart() {

    /*
     * Verificação de segurança.
     */

    if (
        !cartItems ||
        !cartCount ||
        !cartTotal
    ) {

        console.error(
            "Elementos do carrinho não encontrados."
        );

        return;

    }


    /*
     * Limpa os itens.
     */

    cartItems.innerHTML = "";


    /*
     * Carrinho vazio.
     */

    if (cartProducts.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Seu carrinho está vazio.
            </p>
        `;

    }


    /*
     * Total.
     */

    let total = 0;


    /*
     * Cria os produtos do carrinho.
     */

    cartProducts.forEach(
        function (product, index) {

            total += product.price;


            const item =
                document.createElement("div");


            item.classList.add(
                "cart-item"
            );


            item.innerHTML = `
                <div class="cart-item-info">

                    <h4>
                        ${product.name}
                    </h4>

                    <p>
                        ${formatPrice(
                            product.price
                        )}
                    </p>

                </div>

                <button
                    class="remove-item"
                    data-index="${index}"
                >
                    Remover
                </button>
            `;


            cartItems.appendChild(item);

        }
    );


    /*
     * Atualiza contador.
     */

    cartCount.textContent =
        cartProducts.length;


    /*
     * Atualiza preço total.
     */

    cartTotal.textContent =
        formatPrice(total);


    /*
     * Botões de remover.
     */

    const removeButtons =
        document.querySelectorAll(
            ".remove-item"
        );


    removeButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            button.dataset.index
                        );


                    cartProducts.splice(
                        index,
                        1
                    );


                    updateCart();

                }
            );

        }
    );

}


/* ========================================
   FINALIZAR COMPRA
======================================== */

if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        function () {

            if (
                cartProducts.length === 0
            ) {

                alert(
                    "Seu carrinho está vazio!"
                );

                return;

            }


            alert(
                "Compra realizada com sucesso! 🎮🔥"
            );


            /*
             * Limpa o carrinho.
             */

            cartProducts.length = 0;


            updateCart();


            closeCartPanel();

        }
    );

}


/* ========================================
   FILTRO DE CATEGORIAS
======================================== */

const categoryButtons =
    document.querySelectorAll(
        ".category-card, .categoria"
    );


const productCards =
    document.querySelectorAll(
        ".product-card, .produto"
    );


categoryButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function (event) {

                /*
                 * Evita comportamento padrão
                 * caso seja um link.
                 */

                event.preventDefault();


                const category =
                    button.dataset.category;


                /*
                 * Se não houver categoria,
                 * não executa o filtro.
                 */

                if (!category) {

                    return;

                }


                categoryButtons.forEach(
                    function (categoryButton) {

                        categoryButton.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                productCards.forEach(
                    function (product) {

                        const productCategory =
                            product.dataset.category;


                        if (
                            category === "all" ||
                            productCategory === category
                        ) {

                            product.style.display =
                                "block";

                        } else {

                            product.style.display =
                                "none";

                        }

                    }
                );

            }
        );

    }
);


/* ========================================
   PESQUISA DE PRODUTOS
======================================== */

const searchInput =
    document.getElementById(
        "search-input"
    );


if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            const searchValue =
                searchInput.value
                    .toLowerCase()
                    .trim();


            productCards.forEach(
                function (product) {

                    const productName =
                        (
                            product.dataset.name ||
                            ""
                        ).toLowerCase();


                    if (
                        productName.includes(
                            searchValue
                        )
                    ) {

                        product.style.display =
                            "block";

                    } else {

                        product.style.display =
                            "none";

                    }

                }
            );

        }
    );

}


/* ========================================
   MONTE SEU SETUP
======================================== */

const setupItems =
    document.querySelectorAll(
        ".setup-item"
    );


const setupPrice =
    document.getElementById(
        "setup-price"
    );


function updateSetupPrice() {

    if (!setupPrice) {

        return;

    }


    let total = 0;


    setupItems.forEach(
        function (setupItem) {

            /*
             * Só adiciona o valor se o
             * checkbox estiver marcado.
             */

            if (
                setupItem.checked
            ) {

                total += Number(
                    setupItem.value
                );

            }

        }
    );


    setupPrice.textContent =
        formatPrice(total);

}


setupItems.forEach(
    function (item) {

        item.addEventListener(
            "change",
            updateSetupPrice
        );

    }
);


/* ========================================
   NEWSLETTER
======================================== */

const newsletterForm =
    document.getElementById(
        "newsletter-form"
    ) ||
    document.getElementById(
        "newsletterForm"
    );


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /*
             * Procura os possíveis IDs
             * usados no HTML.
             */

            const emailInput =
                document.getElementById(
                    "email"
                ) ||
                document.getElementById(
                    "newsletterEmail"
                );


            if (!emailInput) {

                return;

            }


            const email =
                emailInput.value.trim();


            if (email === "") {

                alert(
                    "Digite um e-mail válido!"
                );

                return;

            }


            alert(
                "Cadastro realizado com sucesso! 🚀"
            );


            newsletterForm.reset();

        }
    );

}


/* ========================================
   LOGIN
======================================== */

const loginBtn =
    document.getElementById(
        "loginBtn"
    );


const loginOverlay =
    document.getElementById(
        "loginOverlay"
    );


const closeLogin =
    document.getElementById(
        "closeLogin"
    );


const loginForm =
    document.getElementById(
        "loginForm"
    );


/* ABRIR LOGIN */

if (
    loginBtn &&
    loginOverlay
) {

    loginBtn.addEventListener(
        "click",
        function () {

            loginOverlay.classList.add(
                "active"
            );

        }
    );

}


/* FECHAR LOGIN */

if (
    closeLogin &&
    loginOverlay
) {

    closeLogin.addEventListener(
        "click",
        function () {

            loginOverlay.classList.remove(
                "active"
            );

        }
    );

}


/* CLICAR FORA DO LOGIN */

if (loginOverlay) {

    loginOverlay.addEventListener(
        "click",
        function (event) {

            if (
                event.target === loginOverlay
            ) {

                loginOverlay.classList.remove(
                    "active"
                );

            }

        }
    );

}


/* ENVIAR LOGIN */

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const emailInput =
                document.getElementById(
                    "loginEmail"
                );


            const passwordInput =
                document.getElementById(
                    "loginPassword"
                );


            if (
                !emailInput ||
                !passwordInput
            ) {

                return;

            }


            const email =
                emailInput.value.trim();


            const password =
                passwordInput.value.trim();


            if (
                email === "" ||
                password === ""
            ) {

                alert(
                    "Preencha todos os campos!"
                );

                return;

            }


            alert(
                "Login realizado com sucesso! 🎮"
            );


            loginOverlay.classList.remove(
                "active"
            );


            loginForm.reset();

        }
    );

}


/* ========================================
   MENU MOBILE
======================================== */

const menuMobile =
    document.getElementById(
        "menu-mobile"
    );


const navLinks =
    document.getElementById(
        "nav-links"
    );


if (
    menuMobile &&
    navLinks
) {

    menuMobile.addEventListener(
        "click",
        function () {

            navLinks.classList.toggle(
                "active"
            );

        }
    );

}


/* ========================================
   FECHAR MENU AO CLICAR
======================================== */

const navigationLinks =
    document.querySelectorAll(
        "#nav-links a, .nav-links a"
    );


navigationLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                if (navLinks) {

                    navLinks.classList.remove(
                        "active"
                    );

                }

            }
        );

    }
);


/* ========================================
   CONTADOR DA PROMOÇÃO
======================================== */

let hours = 5;

let minutes = 59;

let seconds = 59;


const hoursElement =
    document.getElementById(
        "hours"
    );


const minutesElement =
    document.getElementById(
        "minutes"
    );


const secondsElement =
    document.getElementById(
        "seconds"
    );


let countdown;


/* FUNÇÃO DO CONTADOR */

function updateCountdown() {

    /*
     * Só executa se os elementos
     * existirem.
     */

    if (
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {

        return;

    }


    hoursElement.textContent =
        String(hours).padStart(
            2,
            "0"
        );


    minutesElement.textContent =
        String(minutes).padStart(
            2,
            "0"
        );


    secondsElement.textContent =
        String(seconds).padStart(
            2,
            "0"
        );


    if (
        hours === 0 &&
        minutes === 0 &&
        seconds === 0
    ) {

        clearInterval(countdown);

        return;

    }


    if (seconds > 0) {

        seconds--;

    } else {

        seconds = 59;


        if (minutes > 0) {

            minutes--;

        } else {

            minutes = 59;


            if (hours > 0) {

                hours--;

            }

        }

    }

}


/* INICIA O CONTADOR */

if (
    hoursElement &&
    minutesElement &&
    secondsElement
) {

    updateCountdown();


    countdown =
        setInterval(
            updateCountdown,
            1000
        );

}


/* ========================================
   EFEITO 3D NOS CARDS
======================================== */

productCards.forEach(
    function (card) {

        card.addEventListener(
            "mousemove",
            function (event) {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    (y - centerY) / 15;


                const rotateY =
                    (centerX - x) / 15;


                card.style.transform =
                    "perspective(1000px) " +
                    "rotateX(" +
                    rotateX +
                    "deg) " +
                    "rotateY(" +
                    rotateY +
                    "deg) " +
                    "translateY(-8px)";

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform =
                    "perspective(1000px) " +
                    "rotateX(0deg) " +
                    "rotateY(0deg) " +
                    "translateY(0deg)";

            }
        );

    }
);


/* ========================================
   TECLA ESC
======================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            /*
             * Fecha o carrinho.
             */

            closeCartPanel();


            /*
             * Fecha o login.
             */

            if (loginOverlay) {

                loginOverlay.classList.remove(
                    "active"
                );

            }


            /*
             * Fecha o menu mobile.
             */

            if (navLinks) {

                navLinks.classList.remove(
                    "active"
                );

            }

        }

    }
);


/* ========================================
   INICIAR CARRINHO
======================================== */

updateCart();


/* ========================================
   INICIAR PREÇO DO SETUP
======================================== */

updateSetupPrice();