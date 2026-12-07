const tickets = document.querySelectorAll(".ticket");
const orderList = document.querySelector("#order-items");
const ticketCount = document.querySelector("#ticket-count");
const totalPrice = document.querySelector("#total");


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

//how many tickets are chosen
function getTotalTickets() {
    var total = 0;

    tickets.forEach(function(ticket) {
        total += Number(ticket.querySelector(".qty").textContent);
    });

    return total;
}

function counter(node, min, max, initial) {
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
    else if (count + 1>max) {
        count = max;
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
    if (selectedSeats.length > 0) {
        let seatRow = document.createElement("li");

        seatRow.classList.add("seat-row");
        seatRow.textContent = "Seats: " + selectedSeats.join(", ");

        orderList.appendChild(seatRow);
    }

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
    counter(node, 0, 10, getSavedQty(type));
});

//check if user chose the right amt of tickets
function checkTickets() {
    if (getTotalTickets() == 0) {
        showPopup(
            "Ticket Selection Error",
            "You chose " + selectedSeats.length + " seat(s),\nplease pick exactly " + selectedSeats.length + " ticket(s).",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );
        return false;
    }

    if (getTotalTickets() !== selectedSeats.length) {
        showPopup(
            "Ticket Selection Error",
            "You chose " + selectedSeats.length + " seat(s),\nplease pick exactly " + selectedSeats.length + " ticket(s).",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );
        return false;
    }

    return true;
}

updateSummary();

// get movie, date and showtime
var booking = JSON.parse(localStorage.getItem("booking"));

if (booking && booking.movie) {
    var m = booking.movie;

    document.getElementById("ticket-info").textContent =
        m.title + " | " + m.venue;

    document.getElementById("ticket-date").textContent = m.date;
    document.getElementById("ticket-time").textContent = m.time;
    //movie details in the summary
    document.getElementById("summary-movie").textContent = m.title;
    document.getElementById("summary-date").textContent = "Date : " + m.date;
    document.getElementById("summary-time").textContent = "Show Time : " + m.time;
    document.getElementById("summary-hall").textContent = "Venue : " + m.venue;

    document.querySelector(".summary-poster").src = m.poster;
} else {
    // hide empty box if no booking is saved
    document.querySelector(".movie-box").style.display = "none";
}
