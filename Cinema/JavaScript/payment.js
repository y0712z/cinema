// payment javascript
// DEMO ONLY - No real payment is processed.


// After payment completed go back to home page only 
function checkCompletedPayment(){

    if(sessionStorage.getItem("paymentCompleted") === "true"){
        window.location.replace("home.html");
        return true;
    }

    return false;
}

window.addEventListener("pageshow", checkCompletedPayment);

if(checkCompletedPayment()){
    throw new Error("Payment already completed.")
}

// Get saved booking and food cart

const booking = JSON.parse(localStorage.getItem("booking")) || {
    movie: {},
};

const cart = JSON.parse(sessionStorage.getItem("foodCart")) || [];
const tickets = JSON.parse(sessionStorage.getItem("ticketDetails")) || []; // Get ticket and seat data safely
const seats = JSON.parse(sessionStorage.getItem("selectedSeats")) || [];
const subtotal = Number(sessionStorage.getItem("bookingSubtotal")) || 0;

// put the tickets and seats inside booking
booking.tickets = tickets;
booking.seats = seats;

// Check whether the booking is empty
if (tickets.length == 0) {
    alert("Please select your tickets first.");
    window.location.href = "tickets.html";
    throw new Error("No tickets selected.");
}

// Helper functions 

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

// Expandable order summary
function toggleOrder() {
    const details = document.getElementById("order-details");
    const arrow = document.getElementById("order-arrow");

    details.classList.toggle("expand");
    arrow.classList.toggle("expand");
}

// Show the movie information 
if(tickets.length > 0 && booking.movie){

    document.querySelector(".movie-box").classList.remove("hide");

document.getElementById("movie-poster").src =
    booking.movie.poster || "";

document.getElementById("movie-name").textContent =
    booking.movie.title || "Unknown Movie";

document.getElementById("movie-date").textContent =
    "Date: " + (booking.movie.date || "-");

document.getElementById("movie-time").textContent =
    "Show Time: " + (booking.movie.time || "-");

document.getElementById("movie-venue").textContent =
    "Venue: " + (booking.movie.venue || "-") +
    ", " + (booking.movie.hall || "-");;

document.getElementById("movie-seats").textContent =
    "Seats: " + seats.join(", ");

} else {

    document.querySelector(".movie-box").classList.add("hide");

}
// Display the ticket details 

let ticketTotal = 0;
let ticketHtml = "";

if (tickets.length === 0) {

    ticketHtml = '<p class="empty-box">No tickets selected</p>';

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

document.getElementById("ticket-items").innerHTML = ticketHtml;

// Display food details

let foodTotal = 0;
let foodHtml = "";

if (cart.length === 0) {

    foodHtml = '<p class="empty-box">No food ordered</p>';

} else {

    cart.forEach(function(item) {

        const itemTotal = Number(item.price) * Number(item.qty);

        foodTotal += itemTotal;

        let foodName = item.name + " x " + item.qty;
        if(item.description){
            foodName += `<span class="food-description">
            ${item.description}
            </span>`;
        }
        
        foodHtml += row(foodName, money(itemTotal));
    });

}

document.getElementById("order-items").innerHTML = foodHtml;

// Calculate total amount

const total = subtotal;

document.getElementById("total").textContent = money(total);

document.getElementById("pay-button").textContent = "Pay " + money(total);
document.getElementById("pay-button-summary").textContent = "Pay " + money(total);

// Payment method 

let selectedBank = "";
let methodName = "";
let failReason = "";

const paymentMethods =
    document.querySelectorAll('input[name="method"]');

paymentMethods.forEach(function(radio) {

    radio.addEventListener("change", function() {
        var methods = document.querySelectorAll(".method");

        for(var i = 0; i< methods.length; i++){
            methods[i].classList.remove("selected");
        }

        radio.parentElement.classList.add("selected");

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
            document.getElementById("card-number").focus();
        }

    });

});

// Choose bank 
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

// Pay button and form validation 

// Card number formatting
var cardNumber = document.getElementById("card-number");

cardNumber.addEventListener("input", function(){

    var number = this.value.replace(/\D/g, "");
    number = number.slice(0, 16);

    var result = "";
    for (var i = 0; i < number.length; i++) {

        if (i > 0 && i % 4 === 0){
            result += " ";
        }

        result += number[i];
    }

    this.value = result;

    if (number.length === 16){
        document.getElementById("card-expiry").focus();
    }

});
// Card expiry formatting
var expiry = document.getElementById("card-expiry");

expiry.addEventListener("input", function(){

    var number = this.value.replace(/\D/g, "");
    number = number.slice(0, 4);

    if(number.length > 2){
        this.value = number.slice(0, 2)+ "/" + number.slice(2);
    }
    else{
        this.value = number;
    }

    if(number.length === 4){
        document.getElementById("card-CVV").focus();
    }

});

function handlePay() {

    const error = document.getElementById("error");

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const selectedMethod =
        document.querySelector('input[name="method"]:checked');

    error.textContent = "";

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const emailError = document.getElementById("email-error");


    // Clear previous error messages
    nameError.textContent = "";
    phoneError.textContent = "";
    emailError.textContent = "";

    var valid = true;

    // Check customer details
    // check full name
    if (name === "") {
        nameError.textContent = "Please enter your full name.";
        valid = false;
    }
    else if (!/^[\p{L}\p{M} ]+$/u.test(name)){
        nameError.textContent = "Please enter letters only."
        valid = false;
    }

    // check phone number
    if(phone === ""){
        phoneError.textContent = "Please enter your phone number";
        valid = false;
        }
        else if (!/^1\d{8,9}$/.test(phone)) {
            phoneError.textContent = "Please enter a valid phone number.";
            valid = false;
        }

        if (email === ""){
            emailError.textContent = "Please enter your email address.";
            valid = false;
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
            emailError.textContent = "Please enter a valid email address.";
            valid = false;
        }

    if (valid === false){ // stop payment if the personal information is incorrect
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

    // Check card details
    if (method === "card") {

        const cardInput = document.getElementById("card-number");
        const expiryInput = document.getElementById("card-expiry");
        const cvvInput = document.getElementById("card-CVV");

        const cardNumber = cardInput.value.replace(/\s+/g, "");
        const expiry = expiryInput.value.trim();
        const cvv = cvvInput.value.trim();

        const cardNumberError = document.getElementById("card-number-error");
        const expiryError = document.getElementById("card-expiry-error");
        const cvvError = document.getElementById("card-CVV-error");

        // Clear previous error messages
        cardNumberError.textContent = "";
        expiryError.textContent = "";
        cvvError.textContent = "";

        // Check card number
        if (!/^\d{16}$/.test(cardNumber)) {
            cardNumberError.textContent = "Please enter a valid 16-digit card number.";
            valid = false;
        }

        // Check expiry date
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
            expiryError.textContent = "Please enter a valid expiry date (MM/YY).";
            valid = false;
        }

        // Check CVV
        if (!/^\d{3}$/.test(cvv)) {
            cvvError.textContent = "Please enter a valid 3-digit CVV."; 
            valid = false;
        }

        // If any detaild are incorrect, stop the payment
        if (!valid) {
            return;
        }

    }


    // Prepare gateway information
    if (method === "tng") {

        const pendingPayment = {
            ref: "LC" + String(Date.now()).slice(-8),
            total: total,
            method: "Touch 'n Go eWallet"
        };

        sessionStorage.setItem(
            "pendingPayment",
            JSON.stringify(pendingPayment)
        );

        sessionStorage.removeItem("paymentResult");

        window.location.href = "wallet.html";
        return;
    }

    else if (method === "fpx") {

        sessionStorage.setItem("pendingPayment",JSON.stringify({
            bank: selectedBank,
            total: total,
            ref: "LC" + String(Date.now()).slice(-8)
        }));
        window.location.href= "bank.html"
        return;

    }

    else if (method === "card") {

        methodName = "Credit Card";

        failReason =
            "Card payment was rejected. Please try again.";

        document.getElementById("gateway-title").textContent =
            "Card Verification";

        document.getElementById("gateway-text").textContent =
            "Confirm your payment of " + money(total) + " to continue.";

    }

    document.getElementById("gateway-status").textContent = "";

    showStep("step-gateway");

}

document.getElementById("name").addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        document.getElementById("phone").focus();
    }
});

document.getElementById("phone").addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        document.getElementById("email").focus();
    }
});

document.getElementById("pay-button").addEventListener("click", handlePay);
document.getElementById("pay-button-summary").addEventListener("click", handlePay);

// Switch payment
function showStep(id) {

    hide("step-pay");
    hide("step-gateway");

    show(id);

}

// cancel,reject and approve buttons 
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

// Payment successful 
function finishPayment() {

    const ref = "LC" + String(Date.now()).slice(-8);

    //get logged in user email
    const loggedInEmail = (localStorage.getItem("currentUser") || "")
    .trim()
    .toLowerCase();

    const orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    const order = {

        ref: ref,

        account: loggedInEmail || "guest",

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

    sessionStorage.removeItem("foodCart");
    sessionStorage.removeItem("ticketDetails");
    sessionStorage.removeItem("selectedSeats");
    sessionStorage.removeItem("bookingSubtotal");

    // Show success popup
    document.getElementById("popup-text").textContent =
        "Booking reference: " + ref + " | Total: " + money(total);

    show("success-popup");

    setTimeout(goOrders, 3000);

}

// Automatically Go to My Orders page
function goOrders() {

    sessionStorage.setItem("paymentCompleted", "true");
    window.location.replace("myorders.html");

}

document.getElementById("go-orders").addEventListener("click", goOrders);

const paymentResult = sessionStorage.getItem("paymentResult");
    if(paymentResult === "approved"){

    sessionStorage.removeItem("paymentResult");
    sessionStorage.removeItem("pendingPayment");

    finishPayment();

} else if (paymentResult == "rejected") {
    sessionStorage.removeItem("paymentResult");
    sessionStorage.removeItem("pendingPayment");

    document.getElementById("failed-text").textContent =
    "Your payment was rejected.";

    show("failed-popup");
}

// Back to previous page
function goBack() {
    history.back();
}
