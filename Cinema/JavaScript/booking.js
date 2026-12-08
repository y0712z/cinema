var tabParam = new URLSearchParams(window.location.search).get("tab");
var selectedShowtimeStatus = "available";

var cinemaLocations = [
    {
        name: "Sunway Pyramid",
        address: "F1.01, Level 1, Sunway Pyramid,<br>3, Jalan PJS11/15, Bandar Sunway,<br>46150 Petaling Jaya, Selangor, Malaysia",
        map: "https://maps.app.goo.gl/gASpTRt8vBQXxhzL9"
    },
    {
        name: "Sunway Square",
        address: "L1.01, Level 1, Sunway SQ Mall,<br>Jalan Lagoon Selatan, Bandar Sunway,<br>47500 Petaling Jaya, Selangor, Malaysia",
        map: "https://maps.app.goo.gl/UenbkBaVTPTdUcnP8"
    }
];


function goBackToMovies() {

    if (tabParam === "coming") {
        window.location.href = "movies.html?tab=coming";
    }

    else {
        window.location.href = "movies.html?tab=now";
    }

}

// Get selected movie name from URL
var movieParam = new URLSearchParams(window.location.search).get("movie");

// Find selected movie
var selectedMovie = nowshowing.find(function(m) {
    return m.name === movieParam;
});

// If not found, search in Coming Soon
if (!selectedMovie) {
    selectedMovie = comingsoon.find(function(m) {
        return m.name === movieParam;
    });
}

var selectedCinema = "Sunway Pyramid";
var selectedDate = getDateKey(new Date());
var selectedTime = "";
var selectedHallName = "";
var selectedHallKey = "";

// Get date in YYYY-MM-DD format
function getDateKey(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

// Generate the next 3 date buttons
function generateDateButtons() {

    var dateList = document.querySelector(".date-list");

    dateList.innerHTML = "";

    var today = new Date();

    for (var i = 0; i < 3; i++) {

        var currentDate = new Date(today);
        currentDate.setDate(today.getDate() + i);

        var dateKey = getDateKey(currentDate);

        // Display Today for the first button
        var dayName;

        if (i === 0) {
            dayName = "Today";
        } else {
            dayName = currentDate.toLocaleDateString("en-MY", {
                weekday: "short"
            });
        }

        // Display date, e.g. 7 Dec
        var dateLabel = currentDate.toLocaleDateString("en-MY", {
            day: "numeric",
            month: "short"
        });

        var button = document.createElement("button");

        button.className = "date";

        if (i === 0) {
            button.classList.add("active");
        }

        button.dataset.date = dateKey;
        button.setAttribute("onclick", "chooseDate(this)");

        button.innerHTML = `
            <span>${dayName}</span>
            <b>${dateLabel}</b>
        `;

        dateList.appendChild(button);
    }
}

// Generate date buttons when booking page loads
generateDateButtons();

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
    document.getElementById("review-section").style.display = "none";
    document.getElementById("movie-duration").style.display = "none";
    document.getElementById("coming-date").textContent = "🔔In cinemas on " + selectedMovie.date;
    document.getElementById("timeline-release-date").textContent =
    "Release Date: " + selectedMovie.date;
    // Show both cinema locations
    document.getElementById("location-single").style.display = "none";
    document.getElementById("location-all").style.display = "block";
    
    actionButton.textContent = "Remind Me";

    // Show Coming Soon sections
    document.getElementById("countdown-section").style.display = "block";
    document.getElementById("release").style.display = "grid";

    // Start countdown
    startCountdown(selectedMovie.releaseDate);
    updateReleaseTimeline(selectedMovie);

    // Show both cinema locations
    displayAllLocations();

    } else if (selectedMovie.status === "prebook") {
    actionButton.textContent = "Prebook";
    document.getElementById("rating").style.display = "none";
    document.getElementById("movie-duration").style.display = "none";
    document.getElementById("review-section").style.display = "none";
    document.getElementById("booking").style.display = "";
    document.getElementById("countdown-section").style.display = "block";
    document.getElementById("release").style.display = "grid";
    document.getElementById("coming-date").textContent = "🔔In cinemas on " + selectedMovie.date;
    document.getElementById("timeline-release-date").textContent =
    "Release Date: " + selectedMovie.date;
    document.getElementById("location-all").style.display = "none";
    document.getElementById("location-single").style.display = "block";

    displayShowtimes(
        selectedMovie.name,
        selectedCinema,
        selectedDate
    );

    // Start countdown
    startCountdown(selectedMovie.releaseDate);
    updateReleaseTimeline(selectedMovie);

    displayLocation(selectedCinema);

    } else {
         document.getElementById("booking").style.display = "";

        document.getElementById("countdown-section").style.display = "none";
        document.getElementById("release").style.display = "none";
        actionButton.style.display = "block";
        actionButton.textContent = "Book Tickets";
        document.getElementById("location-all").style.display = "none"; 
        document.getElementById("location-single").style.display = "block";

    displayShowtimes(
        selectedMovie.name,
        selectedCinema,
        selectedDate
    );

    // Display reviews for the selected movie
    displayMovieReviews(selectedMovie.name);

    // Reset timeline
    updateReleaseTimeline(selectedMovie);

    displayLocation(selectedCinema);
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

    // Only update showtimes for movies that can be booked
    if (selectedMovie && selectedMovie.status === "prebook" ||
        selectedMovie && selectedMovie.status !== "comingsoon") {

        displayShowtimes(
            selectedMovie.name,
            selectedCinema,
            selectedDate
        );
    }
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
    var now = new Date();

    for (var i = 0; i < hallGroups.length; i++) {

        var hallType = hallGroups[i].dataset.hall;
        var grid = hallGroups[i].querySelector(".showtime-grid");

        grid.innerHTML = "";

        var movieData = showtimeData[movieName];

        if (!movieData ||
            !movieData[cinema] ||
            !movieData[cinema][date] ||
            !movieData[cinema][date][hallType]) {

            hallGroups[i].style.display = "none";
            continue;
        }

        var times = movieData[cinema][date][hallType];

        // Get the selected date
        var selectedDateParts = date.split("-");
        var showDate = new Date(
            Number(selectedDateParts[0]),
            Number(selectedDateParts[1]) - 1,
            Number(selectedDateParts[2])
        );

        var previousMinutes = -1;
        var availableTimes = [];

        // Check every showtime
        for (var j = 0; j < times.length; j++) {

            var parts = times[j].time.match(/(\d+):(\d+)\s*(AM|PM)/i);

            if (!parts) continue;

            var hours = parseInt(parts[1]);
            var minutes = parseInt(parts[2]);
            var period = parts[3].toUpperCase();

            // Convert to 24-hour format
            if (period === "AM" && hours === 12) {
                hours = 0;
            } else if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            var totalMinutes = hours * 60 + minutes;

            // Detect midnight crossover
            // Example: 11:30 PM followed by 1:00 AM
            if (previousMinutes >= 18 * 60 && totalMinutes < 6 * 60) {
                showDate.setDate(showDate.getDate() + 1);
            }

            previousMinutes = totalMinutes;

            // Create the actual showtime date and time
            var actualShowtime = new Date(showDate);

            actualShowtime.setHours(hours, minutes, 0, 0);

            // Only display showtimes that have not passed
            if (actualShowtime > now) {
                availableTimes.push(times[j]);
            }
        }

        // Hide hall if no future showtimes remain
        if (availableTimes.length === 0) {
            hallGroups[i].style.display = "none";
            continue;
        }

        hallGroups[i].style.display = "block";

        // Generate showtime buttons
        for (var j = 0; j < availableTimes.length; j++) {

            var button = document.createElement("button");

            button.className = "showtime " + availableTimes[j].status;

            button.innerHTML =
                "<b>" + availableTimes[j].time + "</b>" +
                "<span>" + getStatusText(availableTimes[j].status) + "</span>";

            if (availableTimes[j].status === "sold-out") {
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

function displayAllLocations() {

    var locationSingle = document.getElementById("location-single");
    var locationAll = document.getElementById("location-all");

    // Hide single location
    locationSingle.style.display = "none";

    // Generate both cinema locations
    var html = "";

    for (var i = 0; i < cinemaLocations.length; i++) {

        var c = cinemaLocations[i];

        html += `
            <div class="location-item">
                <h4>📍${c.name}</h4>
                <p>${c.address}</p>
                <h4>🕒Opening Hours</h4>
                <p>10 AM - 3 AM</p>
                <a href="${c.map}" target="_blank">
                    View on Google Maps
                </a>
            </div>
        `;
    }

    locationAll.innerHTML = html;
    locationAll.style.display = "grid";
}

function chooseShowtime(button) {

    // Get selected showtime
    selectedTime = button.querySelector("b").textContent;

    // Get selected hall
    var hallGroup = button.closest(".hall-group");
    var selectedHall = hallGroup.dataset.hall;
    selectedHallKey = selectedHall;

    // Get selected showtime status
    selectedShowtimeStatus = "available";

    if (button.classList.contains("selling")) {
        selectedShowtimeStatus = "selling";
    }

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

    //remeber hall name
    selectedHallName = hallName;

    document.getElementById("selected-details").textContent =
        cinema + " · " + hallName + " · " + date;

    // Show selected showtime card
    document.getElementById("selected-showtime").style.display = "flex";

    // Highlight selected showtime button
    var allButtons = document.querySelectorAll(".showtime");

    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("selected");
    }

    button.classList.add("selected");
}

// Clear Selected Showtime
function clearShowtime() {
    selectedTime = "";
    selectedHallName = "";
    selectedHallKey = "";
    selectedShowtimeStatus = "available";

    document.getElementById("selected-showtime").style.display = "none";

    var allButtons = document.querySelectorAll(".showtime");

    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("selected");
    }
}

function chooseSeats() {

    //start new booking
    sessionStorage.removeItem("paymentCompleted");
    sessionStorage.removeItem("selectedSeats");
    sessionStorage.removeItem("ticketDetails");
    sessionStorage.removeItem("foodCart");

    // Save movie and showtime
    var booking = {
        movie: {
            title: selectedMovie.name,
            poster: selectedMovie.image,
            date: selectedDate,
            time: selectedTime,
            venue: selectedCinema,
            hall: selectedHallName,
            hallKey: selectedHallKey,
            status: selectedShowtimeStatus
        }
    };

    localStorage.setItem("booking", JSON.stringify(booking));

    window.location.href = "seats.html?hall=" + encodeURIComponent(selectedHallKey);
}


var countdownInterval;

function startCountdown(releaseDate) {

    clearInterval(countdownInterval);

    var targetDate = new Date(releaseDate).getTime();

    // Check whether the release date is valid
    if (isNaN(targetDate)) {
        console.log("Invalid release date:", releaseDate);
        return;
    }

    function updateCountdown() {

        var now = new Date().getTime();
        var distance = targetDate - now;

        if (distance <= 0) {

            document.getElementById("days").textContent = "00";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";

            document.getElementById("countdown-message").textContent =
                "Now showing in cinemas!";

            clearInterval(countdownInterval);
            return;
        }

        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);
}

function updateReleaseTimeline(movie) {

    var bookingItem = document.getElementById("advance-booking");
    var bookingIcon = document.getElementById("booking-icon");
    var bookingStatus = document.getElementById("booking-status");

    if (movie.status === "prebook") {

        bookingItem.classList.add("completed");

        bookingIcon.textContent = "✓";
        bookingStatus.textContent = "Advance Booking Available";

    } else {

        bookingItem.classList.remove("completed");

        bookingIcon.textContent = "🎟";
        bookingStatus.textContent = "Coming Soon";

    }
}