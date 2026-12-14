// SEARCH FUNCTION

const searchInput =
document.getElementById("searchInput");

const productCards =
document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    productCards.forEach((card) => {

        const productName =
        card.dataset.name.toLowerCase();

        if(productName.includes(searchValue)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});




// CART ELEMENTS

const cartIcon =
document.getElementById("cartIcon");

const cartSidebar =
document.getElementById("cartSidebar");

const closeCart =
document.getElementById("closeCart");

const cartItems =
document.getElementById("cart-items");

const cartButtons =
document.querySelectorAll(".cart-btn");
console.log("cart btn found: ",cartButtons.length);

const cartCount =
document.getElementById("cart-count");

const totalPriceElement =
document.getElementById("total-price");




// CART VARIABLES

let count = 0;

let totalPrice = 0;

let currentProduct = "";

let currentPrice = 0;




// HIDE CART COUNT INITIALLY

cartCount.style.display = "none";




// OPEN CART

cartIcon.addEventListener("click", () => {

    cartSidebar.classList.add("active");

});




// CLOSE CART

closeCart.addEventListener("click", () => {

    cartSidebar.classList.remove("active");

});




// ADD TO CART FUNCTION

cartButtons.forEach((button) => {

    button.addEventListener("click", () => {
         console.log("add to cart is clicked");

        const productName =
        button.dataset.product;
        console.log("product: ",productName);

        const productPrice =
        parseInt(button.dataset.price);



        count++;
        checkoutBtn.style.display = "block";
        toggleCheckoutButton();

        totalPrice += productPrice;



        // UPDATE COUNT

        cartCount.style.display = "flex";

        cartCount.innerText = count;



        // UPDATE TOTAL

        totalPriceElement.innerText =
        totalPrice;



        // CREATE CART ITEM

       /* const cartItem =
        document.createElement("div");

        cartItem.classList.add("cart-item");



        cartItem.innerHTML = `

            <p>${productName}</p>

            <button class="remove-btn">
                Remove
            </button>

        `;



        cartItems.appendChild(cartItem);*/




        // REMOVE BUTTON

        const removeBtn =
        cartItem.querySelector(".remove-btn");



        removeBtn.addEventListener("click", () => {

            cartItem.remove();

            count--;
            if(count <= 0){

    checkoutBtn.style.display = "none";

}
            toggleCheckoutButton();

            totalPrice -= productPrice;



            // UPDATE TOTAL

            totalPriceElement.innerText =
            totalPrice;



            // UPDATE COUNT

            if(count > 0){

                cartCount.innerText = count;

            }

            else{

                cartCount.style.display = "none";

            }



            // PREVENT NEGATIVE TOTAL

            if(totalPrice < 0){

                totalPrice = 0;

                totalPriceElement.innerText = 0;

            }

        });

    });

});




// PRODUCT MODAL

const productModal =
document.getElementById("productModal");

const closeModal =
document.getElementById("closeModal");

const modalImage =
document.getElementById("modalImage");

const modalTitle =
document.getElementById("modalTitle");

const modalDescription =
document.getElementById("modalDescription");




// OPEN MODAL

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

            card.querySelector(".cart-btn")
            .dataset.price

        );



        productModal.classList.add("active");

    });

});




// CLOSE MODAL

closeModal.addEventListener("click", () => {

    productModal.classList.remove("active");

});




// BUY NOW BUTTON

const buyNowBtn =
document.getElementById("buyNowBtn");



buyNowBtn.addEventListener("click", () => {

    count++;

    totalPrice += currentPrice;



    // UPDATE COUNT

    cartCount.style.display = "flex";

    cartCount.innerText = count;



    // UPDATE TOTAL

    totalPriceElement.innerText =
    totalPrice;



    // CREATE CART ITEM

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




    // REMOVE BUTTON

    const removeBtn =
    cartItem.querySelector(".remove-btn");



    removeBtn.addEventListener("click", () => {

        cartItem.remove();

        count--;

        totalPrice -= currentPrice;



        // UPDATE TOTAL

        totalPriceElement.innerText =
        totalPrice;



        // UPDATE COUNT

        if(count > 0){

            cartCount.innerText = count;

        }

        else{

            cartCount.style.display = "none";

        }



        // PREVENT NEGATIVE TOTAL

        if(totalPrice < 0){

            totalPrice = 0;

            totalPriceElement.innerText = 0;

        }

    });




    // CLOSE MODAL

    productModal.classList.remove("active");



    // OPEN CART

    cartSidebar.classList.add("active");

});

const filterButtons =
document.querySelectorAll(".filter-btn");



filterButtons.forEach((button) => {

    button.addEventListener("click", () => {
       

        // REMOVE ACTIVE CLASS

        filterButtons.forEach((btn) => {

            btn.classList.remove("active");

        });



        // ADD ACTIVE CLASS

        button.classList.add("active");



        const filterValue =
        button.dataset.filter;



        productCards.forEach((card) => {

            if(

                filterValue === "all" ||

                card.dataset.name === filterValue

            ){

                card.style.display = "block";

            }

            else{

                card.style.display = "none";

            }

        });

    });

});

const chatbotToggle =
document.getElementById("chatbotToggle");

const chatbotContainer =
document.getElementById("chatbotContainer");

const closeChatbot =
document.getElementById("closeChatbot");

const sendBtn =
document.getElementById("sendBtn");

const chatInput =
document.getElementById("chatInput");

const chatBody =
document.getElementById("chatBody");




// OPEN CHATBOT

chatbotToggle.addEventListener("click", () => {

    chatbotContainer.classList.add("active");

});




// CLOSE CHATBOT

closeChatbot.addEventListener("click", () => {

    chatbotContainer.classList.remove("active");

});




// SEND MESSAGE






function sendMessage(){

    const userText =
    chatInput.value.trim().toLowerCase();

    if(userText === "") return;




    // USER MESSAGE

    const userMessage =
    document.createElement("div");

    userMessage.classList.add("user-message");

    userMessage.innerText = userText;

    chatBody.appendChild(userMessage);




    // BOT RESPONSE

    const botMessage =
    document.createElement("div");

    botMessage.classList.add("bot-message");



    let response =
    "Sorry, I didn't understand that.";




    if(userText.includes("watch")){

        response =
        "⌚ Smart Watch Pro is one of our best premium gadgets.";

    }

    else if(userText.includes("headphone")){

        response =
        "🎧 Neon Headphones deliver immersive futuristic sound.";

    }

    else if(userText.includes("iphone")
    || userText.includes("phone")){

        response =
        "📱 iPhone Ultra offers premium AI camera features.";

    }

    else if(userText.includes("hello")
    || userText.includes("hi")){

        response =
        "👋 Hello! Welcome to NeoCart AI Assistant.";

    }

    else if(userText.includes("price")){

        response =
        "💰 Prices are displayed on every product card.";

    }




    setTimeout(() => {

        botMessage.innerText = response;

        chatBody.appendChild(botMessage);

        chatBody.scrollTop =
        chatBody.scrollHeight;

    }, 700);




    // CLEAR INPUT

    chatInput.value = "";



    // AUTO SCROLL

    chatBody.scrollTop =
    chatBody.scrollHeight;

}

function quickReply(type){

    const botMessage =
    document.createElement("div");

    botMessage.classList.add("bot-message");




    if(type === "watch"){

        botMessage.innerHTML =
        "⌚ Smart Watch Pro is our best futuristic wearable.";

    }



    else if(type === "audio"){

        botMessage.innerHTML =
        "🎧 Neon Headphones provide immersive futuristic sound.";

    }



    else if(type === "phone"){

        botMessage.innerHTML =
        "📱 iPhone Ultra delivers premium AI camera performance.";

    }



    else if(type === "deals"){

        botMessage.innerHTML =
        "🔥 Today's best deal: Smart Watch Pro with premium features.";

    }



    else if(type === "cart"){

        botMessage.innerHTML =
        "🛒 Click the cart icon to view products and total price.";

    }




    chatBody.appendChild(botMessage);




    chatBody.scrollTop =
    chatBody.scrollHeight;




    // AUTO FILTER PRODUCTS

    productCards.forEach((card) => {

        if(

            type === "deals"

        ){

            card.style.display = "block";

        }



        else if(

            type === "cart"

        ){

            return;

        }



        else if(

            card.dataset.name === type

        ){

            card.style.display = "block";

        }



        else{

            card.style.display = "none";

        }

    });

}

// PRODUCT MODAL
// SAFE PRODUCT MODAL

const modal =
document.getElementById("productModal");

const closeModalBtn =
document.getElementById("closeModal");



// OPEN MODAL

document.querySelectorAll(".product-card")
.forEach((card) => {

    card.addEventListener("click", () => {

        const image =
        card.querySelector("img").src;

        const title =
        card.querySelector("h3").innerText;

        const description =
        card.querySelector("p").innerText;

        const price =
        card.querySelector(".price").innerText;



        document.getElementById("modalImage").src =
        image;

        document.getElementById("modalTitle").innerText =
        title;

        document.getElementById("modalDescription").innerText =
        description;

        document.getElementById("modalPrice").innerText =
        price;



        modal.classList.add("active");

    });

});




// CLOSE BUTTON

closeModalBtn.addEventListener("click", () => {

    modal.classList.remove("active");

});




// OUTSIDE CLICK CLOSE

modal.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.classList.remove("active");

    }

});

// CHECKOUT SYSTEM

// CHECKOUT SYSTEM

// CHECKOUT SYSTEM

const checkoutBtn =
document.getElementById("checkoutBtn");

const checkoutModal =
document.getElementById("checkoutModal");

const closeCheckout =
document.getElementById("closeCheckout");

const placeOrderBtn =
document.getElementById("placeOrderBtn");




// HIDE BUTTON INITIALLY

checkoutBtn.style.display = "none";




// SHOW BUTTON WHEN ITEM ADDED

function toggleCheckoutButton(){
    console.log("btn is called");

    if(count > 0){

        checkoutBtn.style.display = "block";

    }

    else{

        checkoutBtn.style.display = "none";

    }

}




// OPEN CHECKOUT

checkoutBtn.addEventListener("click", () => {

    checkoutModal.classList.add("active");

});




// CLOSE CHECKOUT

closeCheckout.addEventListener("click", () => {

    checkoutModal.classList.remove("active");

});




// PLACE ORDER

placeOrderBtn.addEventListener("click", () => {

    checkoutModal.classList.remove("active");



    // SUCCESS POPUP

    alert("🎉 Order Placed Successfully!");



    // RESET CART

    cartItems.innerHTML = "";



    totalPrice = 0;

    totalPriceElement.innerText = 0;



    count = 0;

    cartCount.style.display = "none";



    toggleCheckoutButton();

});

// ======================
// CHECKOUT FIX
// ======================




// OPEN CHECKOUT

/*checkoutBtn.onclick = () => {

    checkoutModal.classList.add("active");

};




// CLOSE CHECKOUT

closeCheckout.onclick = () => {

    checkoutModal.classList.remove("active");

};*/

// PROFILE PANEL

const profileIcon =
document.getElementById("profileIcon");

const profilePanel =
document.getElementById("profilePanel");

profileIcon.addEventListener("click", () => {

    profilePanel.classList.toggle("active");

});