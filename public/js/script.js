// =============================
// FOOD SEARCH
// =============================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const foods = document.querySelectorAll(".food-item");

        foods.forEach(food => {

            const name = food.innerText.toLowerCase();

            if (name.includes(value)) {
                food.style.display = "block";
            } else {
                food.style.display = "none";
            }

        });

    });

}


// =============================
// CATEGORY FILTER
// =============================

const buttons = document.querySelectorAll(".category-btn");

buttons.forEach(button => {

    button.addEventListener("click", function () {

        const category = this.dataset.category;

        const foods = document.querySelectorAll(".food-item");

        foods.forEach(food => {

            if (category === "all") {

                food.style.display = "block";

            }

            else if (food.dataset.category === category) {

                food.style.display = "block";

            }

            else {

                food.style.display = "none";

            }

        });

    });

});


// =============================
// ADD TO CART
// =============================

const cartButtons = document.querySelectorAll(".add-cart");

cartButtons.forEach(button => {

    button.addEventListener("click", function () {

        const item = {

            name: this.dataset.name,

            price: this.dataset.price,

            image: this.dataset.image,

            category: this.dataset.category

        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(item);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(item.name + " added to cart successfully!");

    });

});