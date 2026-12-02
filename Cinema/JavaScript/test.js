// ===== payment.js ===== //
// ===== Demo only cuz the real payment needs a payment gateway and server.

// ---------- 1. data saved by the earlier page (food,ticket) ---------
const booking = JSON.parse(localStorage.getItem("booking"));
const cart = JSON.parse(localStorage.getItem("foodCart")) || [];

if(!booking){
    alert("Please select your movie and tickets first");
    window.location.href = "movies.html";
}

function money(number){
    return "RM" + number.toFixed(2);
}
function row(left, right){
    return `
    <div class="order-row">
    <span>${left}</span>
    <span>${right}</span>
    </div>
    `;
}

function show(id){document.getElementById(id).classList.remove("hide");}
function hide(id){document.getElementById(id).classList.add("hide");}

// --------- 2. Order summary on the right side ----------
// customer's movie details
document.getElementById("movie-poster").src = booking.movie.poster;
document.getElementById("movie-name").textContent = booking.movie.title;
document.getElementById("movie-date").textContent = "Date:" + booking.movie.date;
document.getElementById("movie-time").textContent = "Show Time:" + booking.movie.time;
document.getElementById("movie-venue").textContent = "Venue:" + booking.movie.venue;

// tickets details
let ticketTotal = 0;
let ticketHtml = "";

if(booking.tickets.length === 0){
    ticketHtml = "<p>No tickets selected</p>";
}
else{

    booking.tickets.forEach(function(t){
        ticketTotal += t.qty * t.price;
        ticketHtml += row(t.type + "x" + t.qty, money(t.qty*t.price));
    });
}

ticketHtml += row("Seats:" + booking.seats.join(","),"");
document.getElementById("ticket-items").innerHTML = ticketHtml;

// Calculate final total
let foodTotal = 0;

cart.forEach(function(item){
    foodTotal += Number(item.price) * Number(item.qty);
});

const total = ticketTotal + foodTotal;

document.getElementById("total").textContent = money(total);
document.getElementById("pay-button").textContent = "Pay " + money(total);

// ---------- 3. Payment method ----------
let selectedBank = "";
let methodName = "";
let failReason = "";

const paymentMethods = document.querySelectorAll('input[name="method"]');

paymentMethods.forEach(function(radio){
    radio.addEventListener("change",function(){
        hide("fpx-box");
        hide("card-box");
        if(radio.value === "fpx"){
            if(selectedBank !== ""){
                show("fpx-box");
            } else {
                show("bank-popup");      // pop up the bank list
            }
        }
        if (radio.value ==="card"){
            show("card-box")};
    });
});

// choosing a bank 
document.querySelectorAll(".bank").forEach(function(button){
    button.addEventListener("click", function(){
        selectedBank = button.textContent;
        document.getElementById("bank-name").textContent = selectedBank;
        hide("bank-popup");
        show("fpx-box");
    });
});
document.getElementById("change-bank").addEventListener("click", function(){ show("bank-popup");});
document.getElementById("close-bank").addEventListener("click", function(){ hide("bank-popup");});

// ---------- 4. Pay button ( check the form and open the payment gateway)


document.getElementById("pay-button").addEventListener("click", function() {
    const error = document.getElementById("error");

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const selectedMethod = document.getElementById('input[name="method"]:checked').value;

    if(!selectedMethod){
        error.textContent = "Please select a payment metyhod.";
        return;
    }

    const method = selectedMethod.value;

    // Check customer details
    if (!name || !phone || !email){
        error.textContent = "Please fill in your name, phone number and email.";
        return;
    }

    if (!/^\d{8,15}$/.test(phone)){
        error.textContent = "Please enter a valid phone number.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        error.textContent = "Please enter a valid email address.";
        return;
    }

    // Check selected payment method
    if (method === "fpx" && selectedBank === ""){
        error.textContent = "Please choose your bank.";
        show("bank-popup");
        return;
    }
    if(method === "card" && document.getElementById("card-number").value.replace(/ /g, "").length < 16){
        error.textContent = "Please enter a 16-digit card number.";
        return;
    }
    error.textContent = "";

    // show why it fails if you press reject 
    if (method ==="tng") {
        methodName = "Touch' n Go eWallet";
        failReason = "Insufficient balance in your Touch' n Go eWallet. Please top up or use another payment method.";
        document.getElementById("gateway-title").textContent = "Touch' n Go eWallet";
        document.getElementById("gateway-text").textContent = "Approve" + money(total) + " to Lumière Cinemas.";
    }
    else if (method === "fpx"){
        methodName = "Online Banking -" + selectedBank;
        failReason = "Bank payment is rejected. Please try again or use another bank.";
        document.getElementById("gateway-title").textContent ="Online Banking - " + selectedBank;
        document.getElementById("gateway-text").textContent = "Your bank sent a one-time verification code to your phone. Approve " + money(total) + " to continue.";
    }
    else if (method === "card"){
        methodName = "Credit Card";
        failReason = "Your card was declined. Please check your card details correctly or use another card.";
        document.getElementById("gateway-title").textContent ="Card verification";
        document.getElementById("gateway-text").textContent = "Confirm your payment of " + money(total) + " to continue.";
    }
    document.getElementById("gateway-status").textContent = "";
    showStep("step-gateway");
});

// ---------- 5. Show payment gateway ----------
function showStep(id){
    hide("step-pay");
    hide("step-gateway");
    show(id);
}

// ---------- 6. gateway buttons ----------
document.getElementById("cancel").addEventListener("click", function(){
    showStep("step-pay");           // cancel maybe customer changed their mind
});

document.getElementById("reject").addEventListener("click", function (){
    document.getElementById("gateway-status").textContent = "Processing payment.....";
    setTimeout(function(){
        document.getElementById("failed-text").textContent = failReason;
        showStep("step-pay");       // back to the form
        show("failed-popup");       // popup shows the payment failed
    },1500)
});

document.getElementById("approve").addEventListener("click", function(){
    document.getElementById("gateway-status").textContent = "Processing payment.....";
    setTimeout(finishPayment, 1500);            // wait 1.5s like a real payment
});

document.getElementById("try-again").addEventListener("click", function(){
    hide("failed-popup");       // close the popup, then the customer can pay again
});

// ---------- 7. payment successful: popup, then go to orders page
function finishPayment() {
    const ref ="LC" + String(Date.now()).slice(-8);

    // record the order. The My orders page reads the list from localStrage.
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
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

    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    // clear current booking and food 
    localStorage.removeItem("booking");
    localStorage.removeItem("foodCart");

    document.getElementById("popup-text").textContent = " Booking reference: " + ref + " | Total: " + money(total);
    show("success-popup");
    setTimeout(goOrders, 3000);         // jump to my Orders after 3s
}

// ---------- Go to my orders ----------
function goOrders() {
    window.location.href = "myorders.html";
}

document.getElementById("go-orders").addEventListener("click", goOrders);