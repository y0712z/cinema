
// ===== payment.js =====
// DEMO ONLY - No real payment is processed.

// ---------- 1. Get saved booking and food cart ----------

const booking = JSON.parse(localStorage.getItem("booking"));
const cart = JSON.parse(localStorage.getItem("foodCart")) || [];

// Check whether booking exists
if (!booking || !booking.movie) {
    alert("Please select your movie and tickets first.");
    window.location.href = "movies.html";
    throw new Error("Booking information is missing.");
}

// Get ticket and seat data safely
const tickets = booking.tickets || [];
const seats = booking.seats || [];

// ---------- 2. Helper functions ----------

function money(number) {
    return "RM " + Number(number).toFixed(2);
}

function row(left, right) {
    return `
        <div class="order-row">
            <span>${left}</span>
            <span>${right}</span>
        </div>
    `;
}

function show(id) {
    const element = document.getElementById(id);
    if (element) element.classList.remove("hide");
}

function hide(id) {
    const element = document.getElementById(id);
    if (element) element.classList.add("hide");
}

// ---------- 3. Display movie information ----------

document.getElementById("movie-poster").src =
    booking.movie.poster || "";

document.getElementById("movie-name").textContent =
    booking.movie.title || "Unknown Movie";

document.getElementById("movie-date").textContent =
    "Date: " + (booking.movie.date || "-");

document.getElementById("movie-time").textContent =
    "Show Time: " + (booking.movie.time || "-");

document.getElementById("movie-venue").textContent =
    "Venue: " + (booking.movie.venue || "-");

// ---------- 4. Display ticket details ----------

let ticketTotal = 0;
let ticketHtml = "";

if (tickets.length === 0) {

    ticketHtml = "<p>No tickets selected</p>";

} else {

    tickets.forEach(function(t) {

        const itemTotal = Number(t.qty) * Number(t.price);

        ticketTotal += itemTotal;

        ticketHtml += row(
            t.type + " x " + t.qty,
            money(itemTotal)
        );

    });

}

ticketHtml += row(
    "Seats: " + seats.join(", "),
    ""
);

document.getElementById("ticket-items").innerHTML = ticketHtml;

// ---------- 5. Display food details ----------

let foodTotal = 0;
let foodHtml = "";

if (cart.length === 0) {

    foodHtml = "<p>No food ordered</p>";

} else {

    cart.forEach(function(item) {

        const itemTotal = Number(item.price) * Number(item.qty);

        foodTotal += itemTotal;

        foodHtml += row(
            item.name + " x " + item.qty,
            money(itemTotal)
        );

    });

}

document.getElementById("order-items").innerHTML = foodHtml;

// ---------- 6. Calculate final total ----------

const total = ticketTotal + foodTotal;

document.getElementById("total").textContent = money(total);

document.getElementById("pay-button").textContent =
    "Pay " + money(total);

// ---------- 7. Payment method ----------

let selectedBank = "";
let methodName = "";
let failReason = "";

const paymentMethods =
    document.querySelectorAll('input[name="method"]');

paymentMethods.forEach(function(radio) {

    radio.addEventListener("change", function() {

        hide("fpx_box");
        hide("card-box");

        if (radio.value === "fpx") {

            if (selectedBank !== "") {
                show("fpx_box");
            } else {
                show("bank-popup");
            }

        }

        if (radio.value === "card") {
            show("card-box");
        }

    });

});

// ---------- 8. Choose bank ----------

document.querySelectorAll(".bank").forEach(function(button) {

    button.addEventListener("click", function() {

        selectedBank = button.textContent.trim();

        document.getElementById("bank-name").textContent =
            selectedBank;

        hide("bank-popup");
        show("fpx_box");

    });

});

document.getElementById("change-bank").addEventListener("click", function() {
    show("bank-popup");
});

document.getElementById("close_bank").addEventListener("click", function() {
    hide("bank-popup");
});

// ---------- 9. Pay button and form validation ----------

document.getElementById("pay-button").addEventListener("click", function() {

    const error = document.getElementById("error");

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const selectedMethod =
        document.querySelector('input[name="method"]:checked');

    error.textContent = "";

    // Check customer details
    if (!name || !phone || !email) {

        error.textContent =
            "Please fill in your name, phone number and email.";

        return;
    }

    if (!/^\d{8,15}$/.test(phone)) {

        error.textContent = "Please enter a valid phone number.";

        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        error.textContent = "Please enter a valid email address.";

        return;
    }

    // Check payment method
    if (!selectedMethod) {

        error.textContent = "Please select a payment method.";

        return;
    }

    const method = selectedMethod.value;

    // Check bank selection
    if (method === "fpx" && selectedBank === "") {

        error.textContent = "Please choose your bank.";

        show("bank-popup");

        return;
    }

    // Check card number
    if (method === "card") {

        const cardNumber =
            document.getElementById("card-number").value.replace(/\s/g, "");

        if (!/^\d{16}$/.test(cardNumber)) {

            error.textContent = "Please enter a valid 16-digit card number.";

            return;
        }

    }

    // Prepare gateway information
    if (method === "tng") {

        methodName = "Touch 'n Go eWallet";

        failReason =
            "Demo payment rejected. Please try another payment method.";

        document.getElementById("gateway-title").textContent =
            "Touch 'n Go eWallet";

        document.getElementById("gateway-text").textContent =
            "Approve " + money(total) + " to Lumière Cinemas.";

    }

    else if (method === "fpx") {

        methodName = "Online Banking - " + selectedBank;

        failReason =
            "Bank payment was rejected. Please try again.";

        document.getElementById("gateway-title").textContent =
            "Online Banking - " + selectedBank;

        document.getElementById("gateway-text").textContent =
            "Confirm your demo payment of " + money(total) + " to continue.";

    }

    else if (method === "card") {

        methodName = "Credit Card";

        failReason =
            "Card payment was rejected. Please try again.";

        document.getElementById("gateway-title").textContent =
            "Card Verification";

        document.getElementById("gateway-text").textContent =
            "Confirm your demo payment of " + money(total) + " to continue.";

    }

    document.getElementById("gateway-status").textContent = "";

    showStep("step-gateway");

});

// ---------- 10. Switch payment steps ----------

function showStep(id) {

    hide("step-pay");
    hide("step-gateway");

    show(id);

}

// ---------- 11. Gateway buttons ----------

document.getElementById("cancel").addEventListener("click", function() {

    showStep("step-pay");

});

document.getElementById("reject").addEventListener("click", function() {

    document.getElementById("gateway-status").textContent =
        "Processing payment...";

    setTimeout(function() {

        document.getElementById("failed-text").textContent =
            failReason;

        showStep("step-pay");

        show("failed-popup");

    }, 1500);

});

document.getElementById("approve").addEventListener("click", function() {

    document.getElementById("gateway-status").textContent =
        "Processing payment...";

    setTimeout(finishPayment, 1500);

});

document.getElementById("try-again").addEventListener("click", function() {

    hide("failed-popup");

});

// ---------- 12. Payment successful ----------

function finishPayment() {

    const ref = "LC" + String(Date.now()).slice(-8);

    const orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    const order = {

        ref: ref,

        status: "Paid",

        paidAt: new Date().toLocaleString(),

        method: methodName,

        customer: {

            name: document.getElementById("name").value.trim(),

            phone: document.getElementById("phone").value.trim(),

            email: document.getElementById("email").value.trim()

        },

        booking: booking,

        cart: cart,

        ticketTotal: ticketTotal,

        foodTotal: foodTotal,

        total: total

    };

    // Save new order
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear current booking
    localStorage.removeItem("booking");

    localStorage.removeItem("foodCart");

    // Show success popup
    document.getElementById("popup-text").textContent =
        "Booking reference: " + ref + " | Total: " + money(total);

    show("success-popup");

    setTimeout(goOrders, 3000);

}

// ---------- 13. Go to My Orders ----------

function goOrders() {

    window.location.href = "orders.html";

}

document.getElementById("go-orders").addEventListener("click", goOrders);
