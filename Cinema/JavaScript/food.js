// ===== food.js =====
// Page flow: movies.html -> tickets.html -> food.html (this page) -> payment.html
// movies.html and tickets.html save the booking in localStorage under the key "booking".

// ---------- 1. tabs: the clicked tab turns gold, the others go back to normal ----------
const tabs = document.querySelectorAll(".tab");
tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
    });
});

// ---------- 2. data ----------
// demo booking: only used when no real booking has been saved yet (delete it when tickets.js is ready)
// (the demo poster is just your logo; the real poster comes from movies.html)
const demoBooking = {
    movie: { title: "Demo Movie", poster: "../Images/Logo and Icon/dark_logo.svg", time: "8:30 PM", date: "15 Nov 2026", venue: "Lumière Cinemas, Hall 3" },
    tickets: [ { type: "Adult", qty: 2, price: 28 } ],
    seats: ["C5", "C6"]
};
const booking = JSON.parse(localStorage.getItem("booking")) || demoBooking;
let cart = JSON.parse(localStorage.getItem("foodCart")) || [];   // food added by the customer

// ---------- 3. small helpers ----------
function money(number) {
    return "RM " + number.toFixed(2);
}
function row(left, right) {
    return '<div class="order-row"><span>' + left + "</span><span>" + right + "</span></div>";
}

// ---------- 4. draw the order summary on the right ----------
function showSummary() {
    // movie: poster + name, show time, date, venue
    document.getElementById("movie-poster").src = booking.movie.poster;
    document.getElementById("movie-name").textContent = booking.movie.title;
    document.getElementById("movie-time").textContent = "Show time: " + booking.movie.time;
    document.getElementById("movie-date").textContent = "Date: " + booking.movie.date;
    document.getElementById("movie-venue").textContent = "Venue: " + booking.movie.venue;

    // tickets and seats
    let ticketTotal = 0;
    let ticketHtml = "";
    booking.tickets.forEach(function (t) {
        ticketTotal += t.qty * t.price;
        ticketHtml += row(t.type + " × " + t.qty, money(t.qty * t.price));
    });
    ticketHtml += row("Seats: " + booking.seats.join(", "), "");
    document.getElementById("ticket_items").innerHTML = ticketHtml;

    // food and drinks (each row has a "-" button)
    let foodTotal = 0;
    let foodHtml = "";
    cart.forEach(function (f, i) {
        foodTotal += f.qty * f.price;
        foodHtml += row('<button class="remove" data-index="' + i + '">−</button>' + f.name + " × " + f.qty, money(f.qty * f.price));
    });
    document.getElementById("order_items").innerHTML = foodHtml;

    // subtotal = tickets + food. Save the cart so payment.html can read it.
    document.getElementById("subtotal").textContent = money(ticketTotal + foodTotal);
    localStorage.setItem("foodCart", JSON.stringify(cart));
}

// ---------- 5. Add to Cart ----------
document.querySelectorAll(".item").forEach(function (item) {
    item.querySelector(".cart").addEventListener("click", function () {
        let name = item.dataset.name;           // from data-name="..."
        let price = Number(item.dataset.price); // from data-price="..."

        // add what was picked in the dropdowns, e.g. "Large Popcorn (Cheese)"
        item.querySelectorAll("select").forEach(function (select) {
            const chosen = select.options[select.selectedIndex];
            name += " (" + chosen.text + ")";
            if (chosen.dataset.price) { price = Number(chosen.dataset.price); }
        });

        // same item already in the cart? then qty + 1
        const found = cart.find(function (f) { return f.name === name; });
        if (found) { found.qty++; } else { cart.push({ name: name, price: price, qty: 1 }); }
        showSummary();
    });
});

// ---------- 6. "-" button: qty - 1 (the row disappears at 0) ----------
document.getElementById("order_items").addEventListener("click", function (event) {
    if (event.target.classList.contains("remove")) {
        const i = Number(event.target.dataset.index);
        cart[i].qty--;
        if (cart[i].qty === 0) { cart.splice(i, 1); }
        showSummary();
    }
});

showSummary();