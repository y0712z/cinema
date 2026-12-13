// 1. Get selected tab and showtime status
var tabParam = new URLSearchParams(window.location.search).get("tab");
var selectedShowtimeStatus = "available";

// 2. Store cinema location information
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

// 3. Return to Movies Page
function goBackToMovies() {

    // Return to Coming Soon tab
    if (tabParam === "coming") {
        window.location.href = "movies.html?tab=coming";
    }

    // Return to Now Showing tab
    else {
        window.location.href = "movies.html?tab=now";
    }
}

// 4. Get selected movie information from URL
var movieParam = new URLSearchParams(window.location.search).get("movie");

// Find selected movie in Now Showing
var selectedMovie = nowshowing.find(function (m) {
    return m.name === movieParam;
});

// If movie is not found, search in Coming Soon
if (!selectedMovie) {
    selectedMovie = comingsoon.find(function (m) {
        return m.name === movieParam;
    });
}

// 5. Store selected booking information
var selectedCinema = "Sunway Pyramid";
var selectedDate = getDateKey(new Date());
var selectedTime = "";
var selectedHallName = "";
var selectedHallKey = "";

// 6. Get date in YYYY-MM-DD format
function getDateKey(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

// 7. Generate the next 3 date buttons
function generateDateButtons() {

    var dateList = document.querySelector(".date-list");

    // Clear existing date buttons
    dateList.innerHTML = "";

    var today = new Date();

    // Generate 3 consecutive dates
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

        // Set the first date as active
        if (i === 0) {
            button.classList.add("active");
        }

        button.dataset.date = dateKey;
        button.setAttribute("onclick", "chooseDate(this)");

        // Display day name and date
        button.innerHTML = `
            <span>${dayName}</span>
            <b>${dateLabel}</b>
        `;

        dateList.appendChild(button);
    }
}

// Prebook date
function generatePrebookDateButtons(movie) {

    var dateList = document.querySelector(".date-list");

    // Clear existing date buttons
    dateList.innerHTML = "";

    // Get the movie release date
    var releaseDate = new Date(movie.releaseDate);

    // Generate 3 consecutive dates
    for (var i = 0; i < 3; i++) {

        var currentDate = new Date(releaseDate);

        currentDate.setDate(releaseDate.getDate() + i);

        var dateKey = getDateKey(currentDate);

        var dayName = i === 0
            ? "Release Day"
            : currentDate.toLocaleDateString("en-MY", {
                weekday: "short"
            });

        var dateLabel = currentDate.toLocaleDateString("en-MY", {
            day: "numeric",
            month: "short"
        });

        var button = document.createElement("button");

        button.className = "date";

        // First date is automatically active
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

    // Automatically select first date
    selectedDate = getDateKey(releaseDate);

    // Display first day's showtimes immediately
    displayShowtimes(
        movie.name,
        selectedCinema,
        selectedDate
    );
}

// 8. Generate date buttons based on movie status

if (selectedMovie && selectedMovie.status === "prebook") {

    generatePrebookDateButtons(selectedMovie);

} else if (selectedMovie && selectedMovie.status !== "comingsoon") {

    generateDateButtons();

}

// 9. Trailer Popup

// Open trailer popup
function openTrailer() {

    var popup = document.getElementById("trailer-popup");
    var video = document.getElementById("movie-trailer");

    // Show popup
    popup.style.display = "flex";

    // Play trailer
    video.play();

}

// Close trailer popup
function closeTrailer() {

    var popup = document.getElementById("trailer-popup");
    var video = document.getElementById("movie-trailer");

    // Stop video
    video.pause();
    video.currentTime = 0;

    // Hide popup
    popup.style.display = "none";

}

// Close popup when clicking outside
document.getElementById("trailer-popup")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeTrailer();
        }

});

// Display selected movie trailer
function displayTrailer(movie) {

    var video = document.getElementById("movie-trailer");

    // Stop previous video
    video.pause();

    // Change video source
    video.src = movie.trailer || "";

    // Load new trailer
    video.load();

}

// 9. Display selected movie information
var movieInfo = document.getElementById("movie-info");

if (selectedMovie) {

    document.getElementById("movie-image").src = selectedMovie.image;
    document.getElementById("movie-name").textContent = selectedMovie.name;
    document.getElementById("movie-genre").textContent = selectedMovie.type + " · ";
    document.getElementById("movie-duration").textContent = selectedMovie.duration + " · ";
    document.getElementById("movie-language").textContent = selectedMovie.language;
    document.getElementById("movie-age").src = selectedMovie.age;
    document.getElementById("movie-rating").textContent = "★ " + getMovieRating(selectedMovie.name);

    // Display movie trailer
    displayTrailer(selectedMovie);

    var actionButton = document.getElementById("button-action");

    // Check movie status
    if (selectedMovie.status === "comingsoon") {

        // Hide booking and review sections
        document.getElementById("booking").style.display = "none";
        document.getElementById("rating").style.display = "none";
        document.getElementById("review-section").style.display = "none";
        document.getElementById("movie-duration").style.display = "none";

        // Display release date
        document.getElementById("coming-date").textContent =
            "🔔In cinemas on " + selectedMovie.date;

        document.getElementById("timeline-release-date").textContent =
            "Release Date: " + selectedMovie.date;

        // Show both cinema locations
        document.getElementById("location-single").style.display = "none";
        document.getElementById("location-all").style.display = "block";

        actionButton.textContent = "Remind Me";

        // Show Coming Soon sections
        document.getElementById("countdown-section").style.display = "block";
        document.getElementById("release").style.display = "grid";

        // Start countdown and update release timeline
        startCountdown(selectedMovie.releaseDate);
        updateReleaseTimeline(selectedMovie);

        // Display both cinema locations
        displayAllLocations();

    } else if (selectedMovie.status === "prebook") {

        actionButton.textContent = "Prebook";

        // Hide movie rating and review sections
        document.getElementById("rating").style.display = "none";
        document.getElementById("movie-duration").style.display = "none";
        document.getElementById("review-section").style.display = "none";

        // Show booking and countdown sections
        document.getElementById("booking").style.display = "";
        document.getElementById("countdown-section").style.display = "block";
        document.getElementById("release").style.display = "grid";

        // Display release date
        document.getElementById("coming-date").textContent =
            "🔔In cinemas on " + selectedMovie.date;

        document.getElementById("timeline-release-date").textContent =
            "Release Date: " + selectedMovie.date;

        // Display selected cinema location
        document.getElementById("location-all").style.display = "none";
        document.getElementById("location-single").style.display = "block";

        // Set booking date to the movie's release date
        generatePrebookDateButtons(selectedMovie);

        // Start countdown and update release timeline
        startCountdown(selectedMovie.releaseDate);
        updateReleaseTimeline(selectedMovie);

        displayLocation(selectedCinema);

    } else {

        // Display normal movie booking section
        document.getElementById("booking").style.display = "";

        // Hide Coming Soon sections
        document.getElementById("countdown-section").style.display = "none";
        document.getElementById("release").style.display = "none";

        actionButton.style.display = "block";
        actionButton.textContent = "Book Tickets";

        // Display selected cinema location
        document.getElementById("location-all").style.display = "none";
        document.getElementById("location-single").style.display = "block";

        // Display available showtimes
        displayShowtimes(
            selectedMovie.name,
            selectedCinema,
            selectedDate
        );

        // Display synopsis
        displaySynopsis(selectedMovie);

        // Display reviews for the selected movie
        displayMovieReviews(selectedMovie.name);

        // Reset release timeline
        updateReleaseTimeline(selectedMovie);

        displayLocation(selectedCinema);
    }

} else if (movieInfo) {

    // Display message if movie cannot be found
    movieInfo.textContent = "Movie not found.";
}

// 10. Scroll to booking section
function goToBooking() {

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// 11. Choose Date
function chooseDate(button) {

    var dates = document.querySelectorAll(".date");

    // Remove active status from all date buttons
    for (var i = 0; i < dates.length; i++) {
        dates[i].classList.remove("active");
    }

    // Highlight selected date
    button.classList.add("active");

    // Get selected date
    selectedDate = button.dataset.date;

    // Only update showtimes for movies that can be booked
    if (selectedMovie && selectedMovie.status != "comingsoon") {

        displayShowtimes(
            selectedMovie.name,
            selectedCinema,
            selectedDate
        );
    }
}

// 12. Choose Cinema
function chooseCinema(button, cinemaName) {

    var cinemas = document.querySelectorAll(".cinema-card");

    // Remove active status from all cinema buttons
    for (var i = 0; i < cinemas.length; i++) {
        cinemas[i].classList.remove("active");
    }

    // Highlight selected cinema
    button.classList.add("active");

    // Update selected cinema
    selectedCinema = cinemaName;
    displayLocation(cinemaName);

    document.getElementById("cinema-heading").textContent = cinemaName;

    // Update showtimes based on selected cinema
    displayShowtimes(selectedMovie.name, selectedCinema, selectedDate);
}

// 13. Display Available Showtimes
function displayShowtimes(movieName, cinema, date) {

    var hallGroups = document.querySelectorAll(".hall-group");
    var now = new Date();

    for (var i = 0; i < hallGroups.length; i++) {

        var hallType = hallGroups[i].dataset.hall;
        var grid = hallGroups[i].querySelector(".showtime-grid");

        // Clear previous showtime buttons
        grid.innerHTML = "";

        var movieData = showtimeData[movieName];

        // Check whether showtime information exists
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

            // Disable sold-out showtimes
            if (availableTimes[j].status === "sold-out") {
                button.disabled = true;
            } else {

                // Select showtime when button is clicked
                button.onclick = function () {
                    chooseShowtime(this);
                };
            }

            grid.appendChild(button);
        }
    }
}

// 14. Convert Showtime Status into Readable Text
function getStatusText(status) {

    if (status === "available") {
        return "Available";
    }

    if (status === "selling") {
        return "Selling fast";
    }

    return "Sold out";
}

// 15. Display Selected Cinema Location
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

    } else if (cinema === "Sunway Square") {

        locationName.textContent = "📍Sunway Square";

        locationAddress.innerHTML =
            "L1.01, Level 1, Sunway SQ Mall," +
            "<br>Jalan Lagoon Selatan, Bandar Sunway," +
            "<br>47500 Petaling Jaya, Selangor, Malaysia";

        locationMap.href =
            "https://maps.app.goo.gl/UenbkBaVTPTdUcnP8";
    }
}

// 16. Display All Cinema Locations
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

// 17. Choose Showtime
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

    // Remember selected hall name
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

// 18. Clear Selected Showtime
function clearShowtime() {

    // Reset selected showtime information
    selectedTime = "";
    selectedHallName = "";
    selectedHallKey = "";
    selectedShowtimeStatus = "available";

    // Hide selected showtime card
    document.getElementById("selected-showtime").style.display = "none";

    // Remove highlight from all showtime buttons
    var allButtons = document.querySelectorAll(".showtime");

    for (var i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove("selected");
    }
}

// 19. Choose Seats and Start Booking
function chooseSeats() {

    // Start new booking
    sessionStorage.removeItem("paymentCompleted");
    sessionStorage.removeItem("selectedSeats");
    sessionStorage.removeItem("ticketDetails");
    sessionStorage.removeItem("foodCart");

    // Save movie and showtime information
    var booking = {
        movie: {
            title: selectedMovie.name,
            poster: selectedMovie.image,
            date: selectedDate,
            time: selectedTime,
            venue: selectedCinema,
            hall: selectedHallName,
            hallKey: selectedHallKey,
            status: selectedShowtimeStatus,
            age: selectedMovie.age,
        }
    };

    localStorage.setItem("booking", JSON.stringify(booking));

    // Redirect to seat selection page
    window.location.href = "seats.html?hall=" + encodeURIComponent(selectedHallKey);
}

//20. Countdown Timer
var countdownInterval;

function startCountdown(releaseDate) {

    // Clear previous countdown
    clearInterval(countdownInterval);

    var targetDate = new Date(releaseDate).getTime();

    // Check whether the release date is valid
    if (isNaN(targetDate)) {
        console.log("Invalid release date:", releaseDate);
        return;
    }

    // Update countdown display
    function updateCountdown() {

        var now = new Date().getTime();
        var distance = targetDate - now;

        // Check whether release date has arrived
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

        // Calculate remaining days, hours, minutes and seconds
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Display countdown values
        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
    }

    // Run countdown immediately
    updateCountdown();

    // Update countdown every second
    countdownInterval = setInterval(updateCountdown, 1000);
}

// 21. Update Movie Release Timeline
function updateReleaseTimeline(movie) {

    var bookingItem = document.getElementById("advance-booking");
    var bookingIcon = document.getElementById("booking-icon");
    var bookingStatus = document.getElementById("booking-status");

    // Check whether advance booking is available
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