// the rows of seats
var seatRows = ["A", "B", "C", "D", "E", "F", "G", "H"];

// occupied seats
var occupiedSeats = ["A3", "B5", "C7", "D2", "E15"];

// seat images
var availableImage = "../Images/Seating/seat-available.svg";
var selectedImage = "../Images/Seating/seat-selected.svg";
var unavailableImage = "../Images/Seating/seat-unavailable.svg";

// get seat layout and summary
var seatLayout = document.getElementById("seat-layout");
var summaryLine = document.querySelector(".summary-line");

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

// create on seat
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

    for (var i = 0; i < seatRows.length; i++) {

        var row = seatRows[i];

        html += '<div class="seat-row">';
        html += '<span class="row-label">' + row + '</span>';

        //left section
        html += '<div class="seat-section">';
        html += makeSeats(row, 1, 4);
        html += '</div>';

        //middle section 
        html += '<div class="seat-section">';
        html += makeSeats(row, 5, 17); 
        html += '</div>';

        //right section
        html += '<div class="seat-section">';
        html += makeSeats(row, 18, 21);
        html += '</div>';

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