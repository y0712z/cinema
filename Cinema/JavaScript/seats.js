//specific hall settings
var hallSettings = {
    "IMAX": {
        name: "IMAX", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [4, 13, 4], occupied: ["A3", "B5", "C7", "D2", "E15"], maxWidth: ""
    },
    "Dolby": {
        name: "Dolby Atmos", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [13], occupied: ["A2", "C5", "D3", "D2", "E8"], maxWidth: "760px"
    },
    "Screen X": {
        name: "Screen X", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [13], occupied: ["C2", "D9", "D10", "G2", "H1"], maxWidth: "760px"
    },
    "Junior": {
        name: "Junior", rows: ["A", "B", "C", "D", "E"], sections: [13], occupied: ["A2", "B3", "B4","C6","C7"], maxWidth: "800px"
    }
};

//which hall
var hallName = new URLSearchParams(window.location.search).get("hall");
var hall = hallSettings[hallName];

// if the address has no hall (or a name that doesn't exist), use IMAX
if (!hall) {
    hall = hallSettings["Dolby"];
}

var seatRows = hall.rows;
var occupiedSeats = hall.occupied;

// seat images
var availableImage = "../Images/Seating/seat-available.svg";
var selectedImage = "../Images/Seating/seat-selected.svg";
var unavailableImage = "../Images/Seating/seat-unavailable.svg";

// get seat layout and summary
var seatLayout = document.getElementById("seat-layout");
var summaryLine = document.querySelector(".summary-line");

//show hall name on page
document.querySelector(".hall-name").textContent = hall.name;
seatLayout.setAttribute("aria-label", hall.name + " seating");

//keep smaller halls from stretching too much
if (hall.maxWidth != "") {
    seatLayout.style.maxWidth = hall.maxWidth;
    seatLayout.style.margin = "0 auto";
}

// true if the page was refreshed (not with back button)
function pageReloaded() {
    var navigation = performance.getEntriesByType("navigation")[0];
    return navigation && navigation.type == "reload";
}

// chosen seats by user
var selectedSeats = [];

if (pageReloaded()) {
    // refresh starts the seat selection again
    sessionStorage.removeItem("selectedSeats");
} else {
    // bring back the seats chosen before
    var saved = sessionStorage.getItem("selectedSeats");

    if (saved) {
        selectedSeats = JSON.parse(saved);
    }
}

// create one seat
function createSeat(seatID) {

    var seatClass = "seat";
    var image = availableImage;
    var disabled = "";

    //check if occupied
    if (occupiedSeats.includes(seatID)) {
        seatClass += " occupied";
        image = unavailableImage;
        disabled = "disabled";
    } 
    //check if seat is selected
    else if (selectedSeats.includes(seatID)) {
        image = selectedImage;
    }

    return '<button type="button" class="' + seatClass + '" data-seat="' + seatID + '" ' + disabled + '>' +
           '<img src="' + image + '" alt="Seat ' + seatID + '">' +
           '</button>';
}

// create seats in one section
function makeSeats(row, first, last) {

    var html = "";

    for (var i = first; i <= last; i++) {
        html += createSeat(row + i);
    }

    return html;
}

// display all seats
function showSeats() {

    var html = "";

    //hall layouts (imax:13px 4fr 13fr 4fr, other halls: 18px 13fr)
    var rowColumns = "18px";

    for (var i = 0; i <hall.sections.length; i++) {
        rowColumns += " " + hall.sections[i] + "fr";
    }

    for (var j = 0; j < seatRows.length; j++) {
        var row = seatRows[j];

        html += '<div class="seat-row" style="grid-template-columns: ' + rowColumns + '">';
        html += '<span class="row-label">' + row + '</span>';

        //build each row section
        var seatNumber = 1;

        for (var i = 0; i < hall.sections.length; i++) {
            var seatsInSection = hall.sections[i];

            html += '<div class="seat-section" style="grid-template-columns: repeat(' + seatsInSection + ', 1fr)">';
            html += makeSeats(row, seatNumber, seatNumber + seatsInSection - 1);
            html += '</div>';

            seatNumber += seatsInSection;
        }
        html += '</div>'
    }
    seatLayout.innerHTML = html;
}

// select/deselect a seat
function clickSeat(seat) {

    var seatID = seat.getAttribute("data-seat");      
    var position = selectedSeats.indexOf(seatID); 

    if (position == -1) {
        //add selected seat
        selectedSeats.push(seatID);
        seat.querySelector("img").src = selectedImage;
    } 
    else {
        // remove selected seat
        selectedSeats.splice(position, 1);
        seat.querySelector("img").src = availableImage;
    }
    updateSummary();

    // save the seats every time one is clicked
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
}

// makes seats clickable
function activateSeats() {

    var allSeats = document.querySelectorAll(".seat");

    for (var i = 0; i < allSeats.length; i++) {
        allSeats[i].onclick = function () {
            clickSeat(this); 
        };
    }
}

//update summary section
function updateSummary() {

    if (selectedSeats.length == 0) {
        summaryLine.textContent = "Seats: none selected";
    } else {
        summaryLine.textContent = "Seats: " + selectedSeats.join(", ");
    }
}

showSeats();
activateSeats();
updateSummary();

//save selected seats when going to a diff page
var continueBtn = document.querySelector(".summary-btn");

continueBtn.onclick = function () {
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
};