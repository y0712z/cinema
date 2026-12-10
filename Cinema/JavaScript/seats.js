//specific hall settings
var hallSettings = {
    "IMAX": {
        name: "IMAX", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [4, 13, 4], 
        occupied: [
            "A3",
            "B5",
            "C7",
            "D2",
            "D19",
            "E15",
            "F15", "F16", "F17",
            "G8", "G14", "G15", "G17",
            "H7", "H8"
        ], 
        sellingOccupied: [
            "A6", "A7", "A1",
            "B3", "B4", "B6", "B7", "B9", "B10", "B11", "B12", "B17",
            "C4", "C9", "C10", "C11", "C12", "C15", "C16", "C17", "C18",
            "D3", "D4", "D10", "D11", "D17", "D18", "D19",
            "E3", "E4", "E8", "E9", "E10", "E16", "E17", "E18", "E19", "E20",
            "F5", "F6", "F7", "F9", "F10", "F13", "F14", "F15", "F16", "F17", "F18", "F19",
            "G3", "G4", "G8", "G9", "G13", "G14", "G15", "G16", "G17", "G20", "G21",
            "H3", "H5", "H6", "H7", "H8", "H9", "H12", "H13", "H14", "H15", "H19"
        ],
        maxWidth: "", screenWidth: "120%"
    },
    "Dolby": {
        name: "Dolby Atmos", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [13], 
        occupied: [
            "A2", 
            "C5", 
            "D3", "D2", 
            "E8",
            "G5",
            "H11"
        ],  
        sellingOccupied: [
            "A6",
            "B1", "B2", "B6", "B7", "B10", "B11", "B12", "B13",
            "C3", "C4", "C8", "C10", "C11", "C12",
            "D4", "D5", "D11", "D12", "D13",
            "E1", "E2", "E3", "E4", "E6", "E7", "E13",
            "F2", "F3", "F9", "F10", "F11", "F13",
            "G3", "G4", "G5", "G11", "G12", "G13",
            "H3", "H4", "H5", "H6", "H9"
        ],
        maxWidth: "670px", screenWidth: "85%"
    },
    "Screen X": {
        name: "Screen X", rows: ["A", "B", "C", "D", "E", "F", "G", "H"], sections: [13],
        occupied: [
            "C2", 
            "D9", "D10", 
            "E8",
            "G2", 
            "H3",
            "G11","G12"
        ], 
        sellingOccupied: [
            "A4", "A5", "A10", "A12", "A13",
            "B3", "B5", "B6", "B7", "B11", "B12", "B13",
            "C1", "C3", "C5", "C7", "C8", "C9", "C13",
            "D2", "D3", "D8", "D12",
            "E4", "E5", "E7", "E12", "E13",
            "F1", "F2", "F8", "F10", "F11",
            "G4", "G8", "G11", "G12",
            "H5", "H6", "H7", "H10",
        ],
        maxWidth: "670px", screenWidth: "100%"
    },
    "Junior": {
        name: "Junior", rows: ["A", "B", "C", "D", "E"], sections: [13], 
        occupied: [
            "A2", 
            "B3", "B4",
            "C6","C7"
        ], 
        sellingOccupied: [
            "A1", "A6", "A7", "A11", "A12", "A13",
            "B2", "B9", "B10", "B11", "B12",
            "C1", "C2", "C3", "C10", "C12",
            "D2", "D4", "D5", "D9", "D12", "D13",
            "E3", "E4", "E10", "E11",
        ],
        maxWidth: "710px", screenWidth: "65%"
    }
};

//which hall
var hallName = new URLSearchParams(window.location.search).get("hall");
var hall = hallSettings[hallName];

// if the address has no hall (or a name that doesn't exist), use IMAX
if (!hall) {
    hallName = "Dolby";
    hall = hallSettings["Dolby"];
}

var seatRows = hall.rows;

var booking = JSON.parse(localStorage.getItem("booking"));

//get showtime status
var showtimeStatus = "available";

if (booking && booking.movie) {
    showtimeStatus = booking.movie.status;
}

//get occupied seats
var occupiedSeats = hall.occupied.slice();

//add more occupied seats if selling fast
if (showtimeStatus == "selling") {
    occupiedSeats = occupiedSeats.concat(hall.sellingOccupied);
}

// seat images
var availableImage = "../Images/Seating/seat-available.svg";
var selectedImage = "../Images/Seating/seat-selected.svg";
var unavailableImage = "../Images/Seating/seat-unavailable.svg";
var okuAvailableImage = "../Images/Seating/oku_available.svg";
var okuSelectedImage = "../Images/Seating/oku_selected.svg";

// get seat layout and summary
var seatLayout = document.getElementById("seat-layout");
var summarySeats = document.getElementById("summary-seats");
var seatCount = document.getElementById("seat-count");

//show hall name on page
document.querySelector(".hall-name").textContent = hall.name;
document.querySelector(".seating-area").classList.add(hallName.toLowerCase().replace(" ", "-"));
seatLayout.setAttribute("aria-label", hall.name + " seating");

//keep smaller halls from stretching too much
if (hall.maxWidth != "") {
    seatLayout.style.maxWidth = hall.maxWidth;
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

    //check for last row's seat
    var row = seatID.charAt(0);
    var seatNumber = Number(seatID.substring(1));
    var lastRow = seatRows[seatRows.length - 1];

    var totalSeats = hall.sections.reduce(function(total, section) {
        return total + section;
    }, 0);

    var okuSeats = row == lastRow && (seatNumber <= 2 || seatNumber > totalSeats - 2);


    //check if occupied
    if (occupiedSeats.includes(seatID)) {
        seatClass += " occupied";
        image = unavailableImage;
        disabled = "disabled";
    } 
    
    //check if seat is selected
    else if (selectedSeats.includes(seatID)) {
        if (okuSeats) {
            image = okuSelectedImage;
        }

        else {
            image = selectedImage;
        }
    }

    else if (okuSeats) {
        image = okuAvailableImage;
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

    // check if it is an OKU seat
    var row = seatID.charAt(0);
    var seatNumber = Number(seatID.substring(1));
    var lastRow = seatRows[seatRows.length - 1];

    var totalSeats = hall.sections.reduce(function(total, section) {
        return total + section;
    }, 0);

    var okuSeats = row == lastRow && (seatNumber <= 2 || seatNumber > totalSeats - 2);

    if (position == -1) {
        //add selected seat
        selectedSeats.push(seatID);

        if(okuSeats) {
            seat.querySelector("img").src = okuSelectedImage;
        }
        else {
            seat.querySelector("img").src = selectedImage;
        }
    } 
    else {
        // remove selected seat
        selectedSeats.splice(position, 1);

        if(okuSeats) {
            seat.querySelector("img").src = okuAvailableImage;
        }
        else {
            seat.querySelector("img").src = availableImage;
        }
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
        summarySeats.textContent = "Seats: none selected";
    } else {
        summarySeats.textContent = "Seats: " + selectedSeats.join(", ");
    }

    seatCount.textContent = selectedSeats.length;
}

// display movie and booking details
if (booking && booking.movie) {

    var m = booking.movie;

    document.getElementById("summary-movie").textContent = m.title;

    document.getElementById("summary-date").textContent = "Date: " + m.date;
    document.getElementById("summary-time").textContent = "Show Time: " + m.time;
    document.getElementById("summary-hall").textContent = "Venue: " + m.venue + ", " + m.hall;

    document.querySelector(".summary-poster").src = m.poster;

} else {

    document.querySelector(".movie-box").style.display = "none";

}

// Expandable order summary
function toggleOrder() {

    var details = document.getElementById("order-details");
    var arrow = document.getElementById("order-arrow");

    details.classList.toggle("expand");
    arrow.classList.toggle("expand");
}

showSeats();
activateSeats();
updateSummary();

//check if a seat is selected before proceeding to ticket selection
function checkSeats() {

    if (selectedSeats.length == 0) {
        showPopup(
            "Seat Selection Error",
            "Please choose a seat before proceeding",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );
        return false;
    }
    sessionStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
    return true;
};

// Back to previous page
function goBack() {
    history.back();
}
