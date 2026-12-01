var tabParam = new URLSearchParams(window.location.search).get("tab");

function goBackToMovies() {

    if (tabParam === "coming") {
        window.location.href = "movies.html?tab=coming";
    }

    else {
        window.location.href = "movies.html?tab=now";
    }

}

// Get the selected movie name from the URL
var movieParam = new URLSearchParams(window.location.search).get("movie");

// Find the selected movie in the nowshowing array
var selectedMovie = null;

for (var i = 0; i < nowshowing.length; i++) {

    if (nowshowing[i].name === movieParam) {
        selectedMovie = nowshowing[i];
        break;
    }

}

// If not found, search in Coming Soon
if (!selectedMovie) {

    for (var i = 0; i < comingsoon.length; i++) {

        if (comingsoon[i].name === movieParam) {
            selectedMovie = comingsoon[i];
            break;
        }

    }

}

var selectedCinema = "Sunway Pyramid";
var selectedDate = "1 Dec";

// Display the selected movie information
var movieInfo = document.getElementById("movie-info");
if (selectedMovie) {

    document.getElementById("movie-image").src = selectedMovie.image;
    document.getElementById("movie-name").textContent = selectedMovie.name;
    document.getElementById("movie-genre").textContent = selectedMovie.type + " · ";
    document.getElementById("movie-duration").textContent = selectedMovie.duration + " · ";
    document.getElementById("movie-language").textContent = selectedMovie.language;
    document.getElementById("movie-age").src = selectedMovie.age;
    document.getElementById("movie-rating").textContent = "★ " + selectedMovie.rating;
    document.getElementById("movie-synopsis").textContent = selectedMovie.synopsis;

     var actionButton = document.getElementById("button-action");

     // Check movie status
    if (selectedMovie.status === "comingsoon") {

    // Hide showtimes
    document.getElementById("booking").style.display = "none";
    document.getElementById("rating").style.display = "none";
    document.getElementById("movie-duration").style.display = "none";
    actionButton.textContent = "Set Reminder";

    } else if (selectedMovie.status === "prebook") {
    actionButton.textContent = "Prebook";
    document.getElementById("rating").style.display = "none";
    document.getElementById("movie-duration").style.display = "none";
    document.getElementById("booking").style.display = "block";

    displayShowtimes(
        selectedMovie.name,
        selectedCinema,
        selectedDate
    );
    } else {
         document.getElementById("booking").style.display = "block";
         actionButton.textContent = "Book Tickets";
      
    displayShowtimes(
        selectedMovie.name,
        selectedCinema,
        selectedDate
    );

    }

} else if (movieInfo) {

    movieInfo.textContent = "Movie not found.";

}

// Scroll to booking section
function goToBooking() {

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });

}

// Choose Date
function chooseDate(button) {

    var dates = document.querySelectorAll(".date");

    for (var i = 0; i < dates.length; i++) {
        dates[i].classList.remove("active");
    }

    button.classList.add("active");

    // Get selected date
    selectedDate = button.dataset.date;

    // Update showtimes
    displayShowtimes(
        selectedMovie.name,
        selectedCinema,
        selectedDate
    );

}

// Choose Cinema
function chooseCinema(button, cinemaName) {

    var cinemas = document.querySelectorAll(".cinema-card");

    for (var i = 0; i < cinemas.length; i++) {
        cinemas[i].classList.remove("active");
    }

    button.classList.add("active");

     // Update selected cinema
    selectedCinema = cinemaName;
    displayLocation(cinemaName);

     document.getElementById("cinema-heading").textContent = cinemaName;
     displayShowtimes(selectedMovie.name, selectedCinema, selectedDate);

}

function displayShowtimes(movieName, cinema, date) {

    var hallGroups = document.querySelectorAll(".hall-group");

    for (var i = 0; i < hallGroups.length; i++) {

        var hallType = hallGroups[i].dataset.hall;

        var grid = hallGroups[i].querySelector(".showtime-grid");

        // Clear previous showtimes
        grid.innerHTML = "";

        // Get showtime data
        var movieData = showtimeData[movieName];

        if (!movieData ||
            !movieData[cinema] ||
            !movieData[cinema][date] ||
            !movieData[cinema][date][hallType]) {

            hallGroups[i].style.display = "none";
            continue;
        }

        var times = movieData[cinema][date][hallType];

        hallGroups[i].style.display = "block";

        // Generate buttons
        for (var j = 0; j < times.length; j++) {

            var button = document.createElement("button");

            button.className = "showtime " + times[j].status;

            button.innerHTML =
                "<b>" + times[j].time + "</b>" +
                "<span>" + getStatusText(times[j].status) + "</span>";

            if (times[j].status === "sold-out") {

                button.disabled = true;

            } else {

                button.onclick = function() {
                    chooseShowtime(this);
                };

            }

            grid.appendChild(button);

        }

    }

}


// Convert status into readable text
function getStatusText(status) {

    if (status === "available") {
        return "Available";
    }

    if (status === "selling") {
        return "Selling fast";
    }

    return "Sold out";

}

function displayLocation(cinema) {

    var locationName = document.getElementById("location-name");
    var locationAddress = document.getElementById("location-address");
    var locationMap = document.getElementById("location-map");

    if (cinema === "Sunway Pyramid") {

        locationName.textContent = "📍Sunway Pyramid";

        locationAddress.innerHTML =
            "F1.01, Level 1, Sunway Pyramid," +
            "<br>3, Jalan PJS11/15, Bandar Sunway," +
            "<br>46150 Petaling Jaya, Selangor, Malaysia";

        locationMap.href =
            "https://maps.app.goo.gl/gASpTRt8vBQXxhzL9";

    } 

    else if (cinema === "Sunway Square") {

        locationName.textContent = "📍Sunway Square";

        locationAddress.innerHTML =
            "L1.01, Level 1, Sunway SQ Mall," +
            "<br>Jalan Lagoon Selatan, Bandar Sunway," +
            "<br>47500 Petaling Jaya, Selangor, Malaysia";

        locationMap.href =
            "https://maps.app.goo.gl/UenbkBaVTPTdUcnP8";
    }
}


function chooseShowtime(button) {

    // Get selected showtime
    var selectedTime = button.querySelector("b").textContent;

    // Get selected hall
    var hallGroup = button.closest(".hall-group");
    var selectedHall = hallGroup.dataset.hall;

    // Get selected cinema and date
    var cinema = selectedCinema;
    var date = selectedDate;

    // Display movie name and showtime
    document.getElementById("selected-movie").textContent =
        selectedMovie.name + " · " + selectedTime;

    // Display cinema, hall and date
    var hallName = selectedHall;

    if (selectedHall === "Dolby") {
        hallName = "Dolby Atmos";
    }

    document.getElementById("selected-details").textContent =
        cinema + " · " + hallName + " · " + date;

    // Show selected showtime card
    document.getElementById("selected-showtime").style.display = "block";

    // Highlight selected showtime button
    var allButtons = document.querySelectorAll(".showtime");

    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("selected");
    }

    button.classList.add("selected");
}

// Clear Selected Showtime
function clearShowtime() {

    document.getElementById("selected-showtime").style.display = "none";

    var allButtons = document.querySelectorAll(".showtime");

    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("selected");
    }
}

function chooseSeats() {

    window.location.href = "seat-selection.html";
}