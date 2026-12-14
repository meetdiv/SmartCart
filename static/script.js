console.log("im running");
// CART ELEMENTS

const cartIcon =
document.getElementById("cartIcon");

const cartSidebar =
document.getElementById("cartSidebar");

const closeCart =
document.getElementById("closeCart");

const cartItems =
document.getElementById("cart-items");

const cartCount =
document.getElementById("cart-count");

const totalPriceElement =
document.getElementById("total-price");

const cartButtons =
document.querySelectorAll(".cart-btn");
console.log("Cart buttons:", cartButtons.length);
const checkoutBtn =
document.getElementById("checkoutBtn");

const checkoutModal =
document.getElementById("checkoutModal");

const closeCheckout =
document.getElementById("closeCheckout")
closeCheckout.addEventListener("click", () => {

    console.log("Close checkout clicked");

    checkoutModal.classList.remove("active");
    checkoutModal.style.display = "none";

});

const placeOrderBtn =
document.getElementById("placeOrderBtn");
checkoutBtn.style.display = "none";


// CART DATA

let count = 0;
let totalPrice = 0;
cartIcon.addEventListener("click", () => {

    cartSidebar.classList.add("active");

});
closeCart.addEventListener("click", () => {

    cartSidebar.classList.remove("active");

});
cartButtons.forEach((button) => {

    button.addEventListener("click", (e) => {

        e.stopPropagation();

        const productName =
        button.dataset.product;

        const productPrice =
        parseInt(button.dataset.price);

        count++;
        updateCheckoutButton();

        cartCount.innerText = count;
        cartCount.style.display = "flex";

        totalPrice += productPrice;
        totalPriceElement.innerText = totalPrice;

        const cartItem =
        document.createElement("div");

        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <p>${productName}</p>
            <button class="remove-btn">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
        cartSidebar.classList.add("active");

        const removeBtn =
        cartItem.querySelector(".remove-btn");

        removeBtn.addEventListener("click", () => {

            cartItem.remove();

            count--;
            updateCheckoutButton();
            totalPrice -= productPrice;

            if(count < 0) count = 0;
            if(totalPrice < 0) totalPrice = 0;

            cartCount.innerText = count;
            totalPriceElement.innerText = totalPrice;

            if(count === 0){

                cartCount.style.display = "none";
                totalPriceElement.innerText = 0;

            }

        });

    });

});
const productCards =
document.querySelectorAll(".product-card");

const productModal =
document.getElementById("productModal");

const closeModal =
document.getElementById("closeModal");
closeModal.addEventListener("click", () => {

    productModal.classList.remove("active");

});

const modalImage =
document.getElementById("modalImage");

const modalTitle =
document.getElementById("modalTitle");

const modalDescription =
document.getElementById("modalDescription");
productCards.forEach((card) => {

    card.addEventListener("click", () => {

        modalImage.src =
        card.dataset.image;

        modalTitle.innerText =
        card.dataset.title;

        modalDescription.innerText =
        card.dataset.description;
        currentProduct =
card.dataset.title;

currentPrice =
parseInt(
    card.querySelector(".cart-btn").dataset.price
);

        productModal.classList.add("active");

    });

});

const buyNowBtn =
document.getElementById("buyNowBtn");

buyNowBtn.addEventListener("click", () => {

    count++;
    updateCheckoutButton();

    totalPrice += currentPrice;

    cartCount.innerText = count;
    cartCount.style.display = "flex";

    totalPriceElement.innerText = totalPrice;

    const cartItem =
    document.createElement("div");

    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `
        <p>${currentProduct}</p>
        <button class="remove-btn">
            Remove
        </button>
    `;

    cartItems.appendChild(cartItem);

    const removeBtn =
    cartItem.querySelector(".remove-btn");

    removeBtn.addEventListener("click", () => {

        cartItem.remove();

        count--;
        updateCheckoutButton();
        totalPrice -= currentPrice;

        cartCount.innerText = count;
        totalPriceElement.innerText = totalPrice;

        if(count <= 0){

            count = 0;
            totalPrice = 0;

            cartCount.style.display = "none";
            totalPriceElement.innerText = 0;

        }

    });

    productModal.classList.remove("active");

    cartSidebar.classList.add("active");

});

function updateCheckoutButton(){

    if(count > 0){

        checkoutBtn.style.display = "block";

    }

    else{

        checkoutBtn.style.display = "none";

    }

}

checkoutBtn.addEventListener("click", () => {
    console.log("Checkout clicked");
    checkoutModal.classList.add("active");
    console.log(checkoutModal);
    checkoutModal.style.display = "flex";

});


closeCheckout.addEventListener("click", () => {
     console.log("Close checkout clicked");
     checkoutModal.classList.remove("active");
     checkoutModal.style.display = "none";
});


placeOrderBtn.addEventListener("click", () => {

    const successMessage =
document.getElementById("successMessage");

successMessage.classList.add("show");

setTimeout(() => {
    successMessage.classList.remove("show");
}, 3000);

checkoutModal.style.display = "none";



    cartItems.innerHTML = "";

    count = 0;
    totalPrice = 0;

    cartCount.style.display = "none";

    totalPriceElement.innerText = 0;

    updateCheckoutButton();

    checkoutModal.classList.remove("active");

    cartSidebar.classList.remove("active");

});

const searchInput =
document.getElementById("searchInput");


searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    productCards.forEach((card) => {

        const title =
        card.querySelector("h3")
        .innerText
        .toLowerCase();

        if(title.includes(searchValue)){

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// PROFILE PANEL

const profileIcon = document.getElementById("profileIcon");
const profilePanel = document.getElementById("profilePanel");

profileIcon.addEventListener("click", (e) => {

    e.stopPropagation();

    profilePanel.classList.toggle("active");

});

document.addEventListener("click", (e) => {

    if (
        !profilePanel.contains(e.target) &&
        !profileIcon.contains(e.target)
    ) {
        profilePanel.classList.remove("active");
    }

});

// CHATBOT

const chatbotToggle =
document.getElementById("chatbotToggle");

const chatbotContainer =
document.getElementById("chatbotContainer");

const closeChatbot =
document.getElementById("closeChatbot");

const chatBody =
document.getElementById("chatBody");

chatbotToggle.addEventListener("click", () => {
    chatbotContainer.classList.add("active");
});

closeChatbot.addEventListener("click", () => {
    chatbotContainer.classList.remove("active");
});

function addBotMessage(message){

    const botMessage =
    document.createElement("div");

    botMessage.classList.add("bot-message");

    botMessage.innerHTML = message;

    chatBody.appendChild(botMessage);

    chatBody.scrollTop = chatBody.scrollHeight;
}

function quickReply(type){

    if(type === "watch"){

        addBotMessage(
            "⌚ Smart Watch Pro is available for ₹14,999.<br><br>Features: Health Tracking, GPS, AI Fitness Assistant."
        );

    }

    else if(type === "audio"){

        addBotMessage(
            "🎧 Neon Headphones are available for ₹7,499.<br><br>Features: Noise Cancellation, Deep Bass, Wireless."
        );

    }

    else if(type === "phone"){

        addBotMessage(
            "📱 iPhone Ultra is available for ₹89,999.<br><br>Features: AI Camera, OLED Display, Premium Performance."
        );

    }

    else if(type === "deals"){

        addBotMessage(
            "🔥 Best Deal Today:<br><br>Neon Headphones - ₹7,499<br>Save 20% this week."
        );

    }

    else if(type === "cart"){

        addBotMessage(
            "🛒 Cart Help:<br><br>Add products using Add To Cart.<br>Open the cart icon to manage products.<br>Use Checkout to place your order."
        );

    }

}