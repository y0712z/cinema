// ===== payment.js ===== //
// ===== Demo only cuz the real payment needs a payment gateway and server.

// ---------- 1. data saved by the earlier page (food,ticket) ---------
const demoBooking ={
    movie: { title:"Demo Movie", poster: "...//Images/Movies/now_showing/avengers.jpg", time:"8:30 PM", date: "15 Dec 2026", venue:"Lumière Cinema, Hall 2"},
    tickets: [{ type:"Adult", qty:3, price:42.00}],
    seats: ["C5", "C6"]
};
const booking = JSON.parse(localStorage.getItem("booking")) || demoBooking;
const cart = JSON.parse(localStorage.getItem("foodCart")) || [];

function money(number){
    return "RM" + number.toFixedd(2);
}
function row(left, right){
    return '<div class="order-row"><span>' + left + "</span><span>" + right + "</span></div>";
}
function show(id){document.getElementById(id).classList.remove("hide");}
function hide(id){document.getElementById(id).classList.add("hide");}

// --------- 2. Order summary on the right side ----------
document.getElementById("movue-poster").src = booking.movie.poster;
document.getElementById("movie-name").textContent = booking.movie.title;
document.getElementById("movie-date").textContent = "Date:" + booking.movie.date;
document.getElementById("movie-time").textContent = "Show Time:" + booking.movie.time;
document.getElementById("movie-venue").textContent = "Venue:" + booking.movie.venue;

let ticketTotal = 0;
let foodTotal = 0;
let ticketHtml = "";
booking.tickets.forEach(function(t){
    ticketTotal += t.qty * t.price;
    ticketHtml += row(t.type + "x" + t.qty, money(t.qty*t.price));
});
ticketHtml += row("Seats: " + booking.seats.join(","),"")
document.getElementById("ticket-tiems").innerHTML = ticketHtml;

let foodHtml = "";
cart.forEach(function(f){
    foodTotal += f.qty * f.price;
    foodHtml += row(f.name + "x" + f.qty, money(f.qty *f.price));
});

document.getElementById("order-items").innerHTML = foodHtml;
const total = ticketTotal + foodTotal;
document.getElementById("total").textContent = money(total);
document.getElementById("pay-button").textContent = "Pay" + money(total);

// ---------- 3. Show only one step at a time ----------
function showStep(id){
    hide("step-pay");
    hide("step-gateway");
    show(id);
}

// ---------- 4. Payment method (Online banking will opens the popup box for choosing bank, card will shows the card box) ----------
let selectedBank = "";

document.querySelectorAll('input[name="method"]').forEach(function(radio){
    radio.addEventListener("change",function(){
        hide("fpx-box");
        hide("card-box");
        if(radio.value === "fpx"){
            show("bank-popup");         // pop up the bank list
            if(selectedBank !== ""){show("fpx-box")}
        }
        if(radio.value ==="card"){show("card-box")}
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

// ---------- 5. Pay button ( check the form and open the payment gateway)
let methodName = "";
let failReason = "";

document.getElementById("pay-button").addEventListener("click", function() {
    const error = document.getElementById("error");
    const method = document.getElementById('input[name="method"]:checked').value;

    if (document.getElementById("name").value === "" || document.getElementById("phone").value === "" || document.getElementById("email").value === "" ) {
        error.textContent = "Please fill in your name, phone number and email.";
        return;
    }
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
        document.getElementById("gateway-text").textContent = "Open your Touch' n Go eWallet app and approve" + money(total) + " to Lumière Cinemas"
    }
    else if (method === "fpx"){
        methodName = "Credit / Debit Card";
        failReason = "Your card was declined. Please check your card details correctly or use another card.";
        document.getElementById("gateway-title").textContent ="Card verification";
        document.getElementById("gateway-text").textContent = "Your bank sent a one-time verification code to your phone. Approve " + money(total) + " to continue.";
    }
    document.getElementById("gateway-status").textContent = "";
    showStep("step-gateway");
});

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
    setTimeout(FinishPayment, 1500);            // wait 1.5s like a real payment
});

document.getElementById("try-again").addEventListener("click", function(){
    hide("failed-popup");       // close the popup, then the customer can pay again
});

// ---------- 7. payment successful: popup, then go to orders page
function goOrders() {
    window.location.href = "myorders.html";
}

function finishPayment() {
    const ref ="LC" + String(Date.now()).slice(-8);

    // record the order. The My orders page reads the list from localStrage.
    const orders = JSON.parse(localStorage,getItem("orders")) || [];
    orders.push({
        ref: ref,
        status: "Paid",
        paidAt: new Date().toLocaleString(),
        method: methodName,
        customer: {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value
        },
        }
    })





}
