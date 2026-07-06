alert("Welcome To Dilip Restaurant!");

let count = 0;

function addToCart(item) {
    count++;

    document.getElementById("cart").innerHTML = "🛒 Cart: " + count;

    alert(item + " Added to Cart!");
}

function placeorder() {
    alert("🎉 Thank You! Your Order Has Been Placed Successfully.");

     document.querySelector(".order input[type='text']").value = "";
    document.querySelector(".order input[type='tel']").value = "";
    document.querySelector(".order select").selectedIndex = 0;
}

function showBill() {

    let food = document.querySelector(".order select").value;

    let total = 0;

    if (food == "Pizza") {
        total = 250;
    }

    else if (food == "Burger") {
        total = 120;
    }

    else if (food == "Cold Drink") {
        total = 50;
    }

    document.getElementById("bill").innerHTML = "💰 Total: Rs " + total;
}

function darkMode() {
    document.body.classList.toggle("dark");
}

let images = [
    "food.jpg.png",
    "pizza.jpg.jpg",
    "burger.jpg.jpg"    
    
];

let index = 0;

setInterval(function () {

    index++;

    if (index >= images.length) {
        index = 0;
    }

    document.getElementById("slider").src = images[index];

}, 2000);

