// ===== food.js =====
// Page flow: movies.html -> tickets.html -> food.html (this page) -> payment.html
// movies.html and tickets.html save the booking in localStorage under the key "booking".

// ---------- 1. tabs: the clicked tab turns gold, the others go back to normal ----------
function chooseFoodTab(category, button, shouldScroll = true) {

    // Update active tab
    var tabs = document.querySelectorAll(".tab");

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    button.classList.add("active");

    // Show selected category
    var foodCategories = document.querySelectorAll(".food-category");

    for (var i = 0; i < foodCategories.length; i++) {

        if (category === "all" ||
            foodCategories[i].dataset.category === category) {
            foodCategories[i].style.display = "block";
        } else {
            foodCategories[i].style.display = "none";
        }
    }

    // Scroll to selected category
if (shouldScroll) {

    if(category === "all"){
        window.scrollTo({
            top: 0,
            behavior:"smooth"
        });
    } else{
        var selectedCategory = document.querySelector(
            '.food-category[data-category="' + category + '"]'
        );

        window.scrollTo({
            top: selectedCategory.offsetTop - 210,
            behavior: "smooth"
            });
        }
    }
}

// Automatically display Combo first
document.addEventListener("DOMContentLoaded", function() {

    var firstTab = document.querySelector(".tab");

    chooseFoodTab("all", firstTab, false);

});

const items = document.querySelectorAll('.item'); // all the food items in the menu
const orderItems = document.getElementById('order_items'); // the food rows in the order summary

// ---------- 2. Booking and Cart ----------

// read the saved movie information
let booking = JSON.parse(localStorage.getItem("booking")) || {
    movie: {}
};

// get selected tickets from ticket.js
const tickets = JSON.parse(sessionStorage.getItem("ticketDetails")) || [];

// get selected seats from seats.js
const seats = JSON.parse(sessionStorage.getItem("selectedSeats")) || [];

// true if the page was refreshed (not with back button)
function pageReloaded() {
    var navigation = performance.getEntriesByType("navigation")[0];
    return navigation && navigation.type == "reload";
}

//  refresh clears the cart
if (pageReloaded()) {
    sessionStorage.removeItem("foodCart");
}

// read the saved cart
let cart = JSON.parse(sessionStorage.getItem("foodCart"));
if (cart == null) {
    cart = [];
    sessionStorage.setItem("foodCart", JSON.stringify(cart));
}

// Save the cart whenever it changes
function saveCart() {
    sessionStorage.setItem("foodCart", JSON.stringify(cart));
}

// ---------- 3. Small helper functions ----------
// 5 -> "RM5.00"
function money(number) {
    return "RM" + number.toFixed(2);
}

// make one line for the order summary. Text is on the left and price is on the right.
function row(left, right) {
    return `<div class="order-row"><span>${left}</span><span>${right}</span></div>`;
}

// the price of a food box: use the price of the chosen option (e.g. Large).
function getPrice(item) {
    let price = Number(item.getAttribute("data-price")); // the default price
    const selects = item.querySelectorAll("select"); // the chosen option
    for (let i = 0; i < selects.length; i++) {
        const chosen = selects[i].options[selects[i].selectedIndex];
        const optionPrice = chosen.getAttribute("data-price");
        if (optionPrice !== null) {
            price = Number(optionPrice);
        }
    }   
    return price;
}

// the name of a food box with the chosen options (e.g. "Medium Popcorn (Caramel)")
function getName(item) {
    let name = item.getAttribute("data-name"); // the default name
    const selects = item.querySelectorAll("select"); // the chosen option
    for (let i = 0; i < selects.length; i++) {
        const chosen = selects[i].options[selects[i].selectedIndex];
        name = name + " (" + chosen.textContent + ")";
    }
    return name;
}

// ---------- 4. Show the order summary on the right side ----------
function showSummary() {
    // movie info
    if (booking.movie.title && booking.movie) {
        document.querySelector(".movie-box").style.display = "flex";

        document.getElementById("movie-poster").src = booking.movie.poster;
        document.getElementById("movie-name").textContent = booking.movie.title;
        document.getElementById("movie-date").textContent = booking.movie.date;
        document.getElementById("movie-time").textContent = booking.movie.time;
        document.getElementById("movie-venue").textContent = booking.movie.venue;
    } 
    else {

        document.querySelector(".movie-box").style.display = "none";
    }

    // tickets and seats
    let ticketTotal = 0;
    let ticketHtml = "";

    if (tickets.length === 0){
        ticketHtml = "<p>No ticket selected</p>";
    }
    else {
        for (let i = 0; i < tickets.length; i++) {
            const ticket = tickets[i];

            ticketTotal += ticket.price * ticket.qty;
            ticketHtml += row(ticket.type + " x " + ticket.qty, money(ticket.price * ticket.qty));
        }

        if (seats.length > 0) {
            ticketHtml += row("Seats: " + seats.join(", "), "");
        }
    }  
document.getElementById("ticket-items").innerHTML = ticketHtml;

    // food and drinks (every row has a "-" button to minus qty)
    let foodTotal = 0;
    let foodHtml = "";

    for (let i = 0; i < cart.length; i++) {
        const f = cart[i];

        foodTotal += f.price * f.qty;

        foodHtml += `
        <div class="order-row">
            <div class="food-info">
                <button class="remove" data-index="${i}">-</button>
                ${f.name} x ${f.qty}

                <div class="order-description">
                    ${f.description || ""}
                </div>
            </div>
            <span class="food-price">
                ${money(f.price * f.qty)}
            </span>
        </div> `;
    }
    
    // Show food order
    if(cart.length === 0){
        orderItems.innerHTML = "<p>No food ordered</p>";
    } else {
        orderItems.innerHTML = foodHtml;
    }

    // subtotal = tickets + food
    let subtotal = ticketTotal + foodTotal;

    document.getElementById("subtotal").textContent = money(subtotal);

    // save subtotal for payment.js
    sessionStorage.setItem("bookingSubtotal", subtotal);
}

// ---------- 5. Add a food item to the cart ----------
function addToCart(item) {
    const name = getName(item);
    const price = getPrice(item);

    let description = "";
    const desc = item.querySelector(".description");

    if(desc && (name.toLowerCase().includes("combo") || name.includes("nugget set"))){
        description = desc.textContent.trim();
    }

    // already in the cart? If yes, then just increase the qty. If no, add a new row.
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].qty = cart[i].qty + 1;
            cart[i].description = description;
            saveCart();
            showSummary();
            return;
        }
    }

    cart.push({name: name, price: price, qty: 1, description: description });
    saveCart();
    showSummary();
}

// go through every food box once
for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const priceText = item.querySelector(".price");
    const selects = item.querySelectorAll("select");

    // when the user changes the option (e.g. Medium -> Large), the price text changes)
    for (let j = 0; j < selects.length; j++) {
        selects[j].addEventListener("change", function() {
            priceText.textContent = money(getPrice(item));
        });
    }

    // when Add to Cart button is clicked by user, add the items
    item.querySelector(".cart").addEventListener("click", function() {
        addToCart(item);
    });
}

// ---------- 6. Remove by clicking [-] button to minus qty of food in the order summary ----------
orderItems.addEventListener("click", function(event) {
    const button = event.target;                    // the thing that was clicked
    if (button.className === "remove") {
        const i = Number(button.getAttribute("data-index")); // in which row
        cart[i].qty = cart[i].qty - 1; // minus 1
        if (cart[i].qty === 0) {
            cart.splice(i, 1); // remove the row if qty = 0
        }
        saveCart();
        showSummary();
    }
});

// --------- 7. Expandable order summary ----------
function toggleOrder() {
    const details = document.getElementById("order-details");;
    const arrow = document.getElementById("order-arrow");
    details.classList.toggle("expand");
    arrow.classList.toggle("expand");
}

// ---------- 8. When the page loads/open, show the order summary ----------
showSummary();
