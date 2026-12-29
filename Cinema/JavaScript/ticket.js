const tickets = document.querySelectorAll(".ticket");
const orderList = document.querySelector("#order-items");
const ticketCount = document.querySelector("#ticket-count");
const totalPrice = document.querySelector("#total");

//get movie and hall
var booking = JSON.parse(localStorage.getItem("booking"));

//hide child ticket for 18+ movies + change single subtitle to 18 and above 
if (booking && booking.movie && booking.movie.age && booking.movie.age.includes("18")) {

    for (var i = 0; i < tickets.length; i++) {

        if (tickets[i].querySelector("h3").textContent == "Child") {
            tickets[i].style.display = "none";
        }

        if(tickets[i].querySelector("h3").textContent == "Single") {
            tickets[i].querySelector("p").textContent = "Ages 18 and above";
        }
    }
}

//hall
var hall = booking.movie.hall;
var hallPrices = {
    "Junior": {
        "Child": 5,
        "Single": 10,
        "Senior": 5,
        "Student": 7,
        "OKU": 5
    },
    "Dolby Atmos": {
        "Child": 15,
        "Single": 23,
        "Senior": 15,
        "Student": 17,
        "OKU": 15
    },
    "IMAX": {
        "Child": 18,
        "Single": 25,
        "Senior": 18,
        "Student": 20,
        "OKU": 18
    },
    "Screen X": {
        "Child": 18,
        "Single": 25,
        "Senior": 18,
        "Student": 20,
        "OKU":18
    }
}

//change ticket prices according to halls chosen
tickets.forEach(function(ticket){
    var type = ticket.querySelector("h3").textContent;

    var price = hallPrices[hall][type];

    if (price !== undefined) {
        ticket.querySelector(".price").textContent = "RM " + price.toFixed(2);
    }
});

//true if page was refereshed (not with back button)
function pageReloaded() {
    var navigation = performance.getEntriesByType("navigation")[0];
    return navigation && navigation.type == "reload";
}

//refresh will restart ticket selection
if (pageReloaded()) {
    sessionStorage.removeItem("ticketDetails");
}

//previously chosen tickets
var savedTickets = [];

if (sessionStorage.getItem("ticketDetails")) {
    savedTickets = JSON.parse(sessionStorage.getItem("ticketDetails"));
}

// how many of one ticket type were chosen before
function getSavedQty(type) {
    for (var i = 0; i < savedTickets.length; i++) {
        if (savedTickets[i].type == type) {
            return savedTickets[i].qty;
        }
    }
    return 0;
}

//get selected seats
var selectedSeats = [];

if (sessionStorage.getItem("selectedSeats")) {
    selectedSeats = JSON.parse(sessionStorage.getItem("selectedSeats"));
}

// count OKU seats
var okuSeatCount = 0;

for (var i = 0; i < selectedSeats.length; i++) {

    var row = selectedSeats[i].charAt(0);
    var seatNumber = Number(selectedSeats[i].substring(1));

    var lastRow = hall == "Junior" ? "E" : "H";
    var totalSeats = hall == "IMAX" ? 21 : 13;

    if (row == lastRow && (seatNumber <= 2 || seatNumber > totalSeats - 2)) {
        okuSeatCount++;
    }
}

var normalSeatCount = selectedSeats.length - okuSeatCount;
var normalSeatCount = selectedSeats.length - okuSeatCount;

//how many tickets are chosen
function getTotalTickets() {
    var total = 0;

    tickets.forEach(function(ticket) {
        total += Number(ticket.querySelector(".qty").textContent);
    });

    return total;
}

function counter(node, min, initial) {
    let count = initial;

    const qty = node.querySelector(".qty");
    const minusBtn = node.querySelector(".minus");
    const plusBtn = node.querySelector(".plus");

    qty.textContent = count;

    //decrease qty
    minusBtn.addEventListener("click", function () {
        if (count - 1 < min) {
            count = min;
        }
        else {
            count -= 1;
        }
        qty.textContent = count;
        updateSummary();
    });

    //increase qty
   plusBtn.addEventListener("click", function () {

    if (getTotalTickets() >= selectedSeats.length) {
        showPopup(
            "Ticket Selection Error",
            "You chose " + selectedSeats.length + " seat(s)\nPlease pick exactly " + selectedSeats.length + " ticket(s)",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
    );

    return;

    }
    else {
        count += 1 ;
    }
    qty.textContent = count;
    updateSummary();
   });
}


function updateSummary() {
    let count = 0;
    let total = 0;
    orderList.innerHTML = ""; // clear previous order summary

    // calculate ticket quantity and price
    tickets.forEach(function(ticket) {
        let qty = Number(ticket.querySelector(".qty").textContent);
        let price = Number(ticket.querySelector(".price").textContent.replace("RM", ""));

        count += qty;
        total += qty * price;

        // display selected ticket types
        if (qty > 0) {
            let li = document.createElement("li");

            li.classList.add("order-row");

            li.innerHTML =
                "<span>" + ticket.querySelector("h3").textContent + " x " + qty + "</span>" +
                "<span>RM " + (qty * price).toFixed(2) + "</span>";

            orderList.appendChild(li);
        }
    });

    // display seats ONCE, outside the ticket loop
    document.getElementById("summary-seats").textContent = "Seats: " + selectedSeats.join(", ");

    if (count == 0) {
        orderList.textContent = "No tickets selected";
    }

    // update total price
    totalPrice.textContent = "RM " + total.toFixed(2);

    // save ticket subtotal
    sessionStorage.setItem("bookingSubtotal", total);

    // save ticket quantity and price
    var ticketDetails = [];

    tickets.forEach(function(ticket) {
        var qty = Number(ticket.querySelector(".qty").textContent);
        var price = Number(ticket.querySelector(".price").textContent.replace("RM", ""));

        if (qty > 0) {
            ticketDetails.push({
                type: ticket.querySelector("h3").textContent,
                qty: qty,
                price: price
            });
        }
    });

    sessionStorage.setItem("ticketDetails", JSON.stringify(ticketDetails));
}


//select and activate all ticket counters
const counters = document.querySelectorAll(".counter");

counters.forEach(function(node) {
    var type = node.closest(".ticket").querySelector("h3").textContent;
    counter(node, 0, getSavedQty(type));
});

//check if user chose the right amt of tickets
function checkTickets() {

    var okuTickets = 0;
    var normalTickets = 0;

    // count selected ticket types
    tickets.forEach(function(ticket) {

        var type = ticket.querySelector("h3").textContent;
        var qty = Number(ticket.querySelector(".qty").textContent);

        if (type == "OKU") {
            okuTickets += qty;
        }
        else {
            normalTickets += qty;
        }
    });

    // check total tickets
    if (getTotalTickets() != selectedSeats.length) {

        showPopup(
            "Ticket Selection Error",
            "Please choose exactly " + selectedSeats.length + " ticket(s).",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

        return false;
    }

   // check OKU tickets
    else if (okuTickets > 0 && okuSeatCount == 0) {

        showPopup(
            "Ticket Selection Error",
            "You did not select an OKU seat, please choose your correct ticket type.",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

        return false;
    }

    else if (okuTickets != okuSeatCount) {

        showPopup(
            "Ticket Selection Error",
            "You selected " + okuSeatCount + " OKU seat(s). Please choose exactly " + okuSeatCount + " OKU ticket(s).",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

        return false;
    }

    // check normal tickets
    else if (normalTickets != normalSeatCount) {

        showPopup(
            "Ticket Selection Error",
            "You selected " + normalSeatCount + " normal seat(s). Please choose exactly " + normalSeatCount + " normal ticket(s).",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

        return false;
    }

    return true;
}

updateSummary();


if (booking && booking.movie) {
    var m = booking.movie;

    document.getElementById("ticket-info").textContent =
        m.title + " | " + m.venue + ", " + m.hall ;

    var date = new Date(m.date + "T00:00:00");

    var formattedDate = date.toLocaleDateString ("en-US", {
        month: "short",
        day: "numeric"
    });

    document.getElementById("ticket-date").textContent = formattedDate;
    document.getElementById("ticket-time").textContent = m.time;
    //movie details in the summary
    document.getElementById("summary-movie").textContent = m.title;
    document.getElementById("summary-date").textContent = "Date: " + m.date;
    document.getElementById("summary-time").textContent = "Show Time: " + m.time;
    document.getElementById("summary-hall").textContent = "Venue: " + m.venue + ", " + m.hall;

    document.querySelector(".summary-poster").src = m.poster;
} else {
    // hide empty box if no booking is saved
    document.querySelector(".movie-box").style.display = "none";
}

// Expandable order summary
function toggleOrder() {
    const details = document.getElementById("order-details");
    const arrow = document.getElementById("order-arrow");

    details.classList.toggle("expand");
    arrow.classList.toggle("expand");
}

// Back to previous page
function goBack() {
    history.back();
}
