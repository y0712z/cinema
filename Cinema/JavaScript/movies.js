var currentMovieTab = "now";
var currentMovieType = "all";
var selectedLanguages = [];
var selectedAges = [];
var selectedGenres = [];
var filterSort = "rating";
var searchKeyword = "";

// 1. Movie page variables and hall filtering

// Filter halls
var hallMovies = {
    Dolby: [
        "Mikael: Pemburu Dua Alam", "Clayface", "Dear You", "Hi, Mom", "My Love", "Sunshine Women's Choir", "Obsession", "Toy Story 5"
        ,"Moana 2", "Inside Out 2", "Minions & Monsters",  "Spider-Man: Brand New Day", "Avengers: Infinity War", "Resident Evil", "Mission: Impossible-Dead Reckoning"
        ,"Annabelle", "The Odyssey"
    ],
    Junior: [
        "Inside Out 2", "Minions & Monsters", "Moana 2", "Toy Story 5"
    ],
    IMAX: [
        "Spider-Man: Brand New Day", "Avengers: Infinity War", "The Shadow's Edge", "Obsession", "Clayface", "Annabelle", "The Odyssey"
    ],
    ScreenX: [
        "Resident Evil", "Mission: Impossible-Dead Reckoning", "Obsession", "Clayface","Moana 2", "The Shadow's Edge", "Annabelle", "The Odyssey", "Spider-Man: Brand New Day"
    ]
};

var currentHall = "All";
var hallParam = new URLSearchParams(window.location.search).get("hall");

if (hallParam && hallMovies[hallParam]) {
    currentHall = hallParam;
}

function inHall(movie) {
    if (currentHall == "All") {
        return true;
    } else {
        return hallMovies[currentHall].indexOf(movie.name) != -1;
    }
}

// 2. Now Showing movie data

// Movie List
var nowshowing = [
    { name: "Spider-Man: Brand New Day", type: "Action", duration: "2h 25m", rating:"5.0", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/spiderman_poster.jpg", synopsis: "Peter Parker faces new enemies while fighting to protect the city he loves.", status:"nowshowing"},
    { name: "Avengers: Infinity War", type: "Action", duration: "2h 45m", rating:"4.7", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/avengers.jpg", synopsis: "The Avengers unite to stop Thanos from destroying the universe and must risk everything to defeat him.", status:"nowshowing"},
    { name: "Mikael: Pemburu Dua Alam", type: "Action", duration: "2h", rating:"4.5", language:"Malay", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/mikael.jpg", synopsis: "Mikael investigates a mysterious murder and battles supernatural forces to protect the human world.", status:"nowshowing"},
    { name: "Mission: Impossible-Dead Reckoning", type: "Action", duration: "2h 43m", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", rating:"4.9", image:"../Images/Movies/now_showing/mission_impossible_poster.jpg", synopsis: "Ethan Hunt races against time to stop a powerful AI from threatening humanity.", status:"nowshowing"},
    { name: "The Shadow's Edge", type: "Thriller", duration: "2h 21m", rating:"5.0", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/shadow_edge.jpg", synopsis:"A skilled detective teams up with a retired tracker to hunt down a dangerous criminal gang using advanced technology and deception.", status:"nowshowing"},
    { name: "Resident Evil", type: "Thriller", duration: "1h 34m", rating:"4.6", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/resident_evil_poster.jpg", synopsis:"A deadly virus outbreak unleashes terrifying creatures, forcing survivors to fight for their lives against a dangerous biological threat.", status:"nowshowing"},
    { name: "Inside Out 2", type: "Animation", duration: "1h 36m", rating:"4.6", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/inside_out.jpg", synopsis:"Joy and the other emotions face new challenges as Riley experiences unexpected changes during her teenage years.", status:"nowshowing"},
    { name: "Minions & Monsters", type: "Animation", duration: "1h 29m", rating:"4.5", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/minions.jpg", synopsis:"The Minions become Hollywood stars but accidentally unleash monsters, forcing them to work together to save the world.", status:"nowshowing"},
    { name: "Moana 2", type: "Animation", duration: "1h 40m", rating:"5.0", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/moana.jpg", synopsis: "Moana sets sail on a new adventure across the ocean to reunite the people of the sea.", status:"nowshowing"},
    { name: "Toy Story 5", type: "Animation", duration: "1h 42m", rating:"4.5", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/toy_story_poster.jpg", synopsis: "Woody and Buzz team up to rescue a lost toy and discover the true meaning of friendship.", status:"nowshowing"},
    { name: "Dear You", type: "Drama", duration: "1h 58m", rating:"4.2", language:"Mandarin", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/dear_you.jpg", synopsis: "A touching story of love and loss in modern China.", status:"nowshowing"},
    { name: "Hi, Mom", type: "Drama", duration: "2h 8m", rating:"4.4", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/hi_mom.webp", synopsis: "A heartwarming tale of a daughter's journey to understand her mother's sacrifices.", status:"nowshowing"},
    { name: "My Love", type: "Drama", duration: "2h 25m", rating:"4.6", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/my_love.webp", synopsis: "A passionate love story set against the backdrop of a bustling city.", status:"nowshowing"},
    { name: "Sunshine Women's Choir", type: "Drama", duration: "2h 14m", rating:"5.0", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/sunshine_women_choir.jpg", synopsis: "The inspiring story of a women's choir that brings hope and unity to their community.", status:"nowshowing"},
    { name: "Clayface", type: "Thriller", duration: "1h 50m", rating:"4.8", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/clayface.webp", synopsis: "A detective investigates a series of gruesome murders linked to a mysterious figure known as Clayface.", status:"nowshowing"},
    { name: "Obsession", type: "Thriller", duration: "1h 48m", rating:"4.7", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/obsession.jpg", synopsis:"A psychological thriller that delves into the dark depths of human desire and obsession.", status:"nowshowing"},
];

// 3. Display Now Showing movies on the homepage

function showNowshowing(type) {
    var html = "";

    for (var i = 0; i < nowshowing.length; i++) {
        var m = nowshowing [i];

        if ((type == "all" || m.type.toLowerCase() == type) && inHall(m)) {
            html += '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' +
                        '<span class="duration">' + m.type + ' · ' + m.duration + '</span>' +
                        '<span class="rating">★ ' + m.rating + '</span>' +
                    '</h6>' +
                    '<div class="movie_buttons">' +
                        '<button class="book" data-index="' + i + '">' +
                            '<span class="text"><b>Book</b></span>' +
                            '<span class="icon"><img src="../Images/Logo and Icon/ticket_icon.svg"></span>' +
                        '</button>' +
                    '</div>' +
                    '</div>';
        }
    }

    document.getElementById("home-movie-list").innerHTML = html;
}

// 4. Now Showing category tabs

var tabs = document.querySelectorAll(".tab");

for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function (e) {
        e.preventDefault();

        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove("active");
        }

        this.classList.add("active");

        showNowshowing(this.dataset.filter);
    };
}

// 5. Homepage movie booking buttons

var homeMovieList = document.getElementById("home-movie-list");

if (homeMovieList) {
    homeMovieList.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;

        var movie = nowshowing[btn.dataset.index];

        if (btn.classList.contains("book")) {
            window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name);
        }
    });
}

// 6. Coming Soon movie data

var comingsoon = [
    { name: "All In", type: "Comedy", date: "15 Jan 2027", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/all_in.jpg", synopsis:"A poker champion accidentally transfers his special ability to a beginner, forcing them to team up against a powerful rival.", status:"comingsoon", releaseDate: "2027-01-15T00:00:00+08:00"},
    { name: "Annabelle", type: "Horror", date: "28 Jan 2027", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/coming_soon/annabelle.jpg", synopsis:"A supernatural horror film about a young girl who becomes the target of a malevolent spirit.", status:"prebook", releaseDate: "2027-01-28T00:00:00+08:00"},
    { name: "The Backrooms", type: "Sci-Fi", date: "5 Feb 2027", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/backrooms.jpg", synopsis:"A mind-bending sci-fi thriller set in an endless maze of yellow rooms and fluorescent lights.", status:"comingsoon", releaseDate: "2027-02-05T00:00:00+08:00"},
    { name: "La La Land", type: "Romance", date: "14 Feb 2027", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/lalaland.jpg", synopsis:"A modern-day musical about a jazz pianist and an aspiring actress who fall in love in Los Angeles.", status:"comingsoon", releaseDate: "2027-02-14T00:00:00+08:00"},
    { name: "The Odyssey", type: "Action", date: "26 Feb 2027", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/odyssey.jpg", synopsis:"An epic adventure film following the journey of a hero as he navigates the treacherous seas in search of his homeland.", status:"prebook", releaseDate: "2027-02-26T00:00:00+08:00"}
];

// 7. Display Coming Soon movies on the homepage

function showComingsoon(type) {
    var html = "";

    for (var i = 0; i < comingsoon.length; i++) {
        var m = comingsoon [i];

        if (type == "all" || m.type.toLowerCase() == type) {
            var buttonHTML = "";

            if (m.status == "comingsoon") {
                buttonHTML =
                    '<button class="remind" data-index="' + i + '">' +
                        '<span class="text"><b>Remind me</b></span>' +
                        '<span class="icon"><img src="../Images/Logo and Icon/reminder_icon.svg"></span>' +
                    '</button>';
            } else if (m.status == "prebook") {
                buttonHTML =
                    '<button class="prebook" data-index="' + i + '">' +
                        '<span class="text"><b>Prebook Now</b></span>' +
                        '<span class="icon"><img src="../Images/Logo and Icon/ticket_icon.svg"></span>' +
                    '</button>';
            }

            html +=
                '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="type_date">' +
                        '<span class="type">' + m.type + '</span>' +
                        '<span class="date">🔔' + m.date + '</span>' +
                    '</h6>' +
                    '<div class="movie_buttons">' +
                        buttonHTML +
                    '</div>' +
                '</div>';
        }
    }

    document.getElementById("home-soon-list").innerHTML = html;
}

// 8. Homepage Remind and Prebook buttons

var homeSoonList = document.getElementById("home-soon-list");

if (homeSoonList) {
    homeSoonList.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;

        var movie = comingsoon[btn.dataset.index];
        if (!movie) return;

        // Prebook button
        if (btn.classList.contains("prebook")) {
            window.location.href =
                "booking.html?tab=coming&movie=" + encodeURIComponent(movie.name);
        }

        // Remind button
        if (btn.classList.contains("remind")) {
            setMovieReminder(movie);
        }
    });
}

// 9. Booking page Remind Me button

var actionButton = document.getElementById("button-action");

if (actionButton) {
    actionButton.addEventListener("click", function () {
        if (selectedMovie && selectedMovie.status === "comingsoon") {
            setMovieReminder(selectedMovie);
        }
    });
}

// 10. Shared reminder function

function setMovieReminder(movie) {
    var remind = JSON.parse(localStorage.getItem(userKey("remindMovies"))) || [];

    // Check whether reminder already exists
    var alreadyReminded = remind.some(function(m) {
        return m.name === movie.name;
    });

    if (alreadyReminded) {
        showPopup(
            "Already Set!",
            "You have already set a reminder for ",
            "../Images/Logo and Icon/reminder_icon.svg",
            "reminder",
            movie.name + "!"
        );

    } else {
        remind.push(movie);

        // Save reminders
        localStorage.setItem(userKey("remindMovies"), JSON.stringify(remind));

        showPopup(
            "Reminder Set!",
            "We'll remind you about ",
            "../Images/Logo and Icon/reminder_icon.svg",
            "reminder",
            movie.name + "!"
        );
    }
}

// 11. Movie category tabs

// Choose movie category
function chooseMovieTab(tab, button) {
    currentMovieTab = tab;

    var tabs = document.querySelectorAll(".movie-tab");

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    if (button) {
        button.classList.add("active");
    }

    // Get movies for the selected tab
    filteredMovies = getFilteredMovies();

    if (tab === "now") {
        document.getElementById("movie-list").style.display = "grid";
        document.getElementById("soon-list").style.display = "none";
        document.getElementById("sort-rating").style.display = "inline-block";

        displayMoviePage("all");

    } else {
        document.getElementById("movie-list").style.display = "none";
        document.getElementById("soon-list").style.display = "grid";
        document.getElementById("sort-rating").style.display = "none";

        displayComingSoon("all");
    }

    updateMovieCount();
}

// Get selected tab from URL
var tabParam = new URLSearchParams(window.location.search).get("tab");

if (tabParam === "coming") {
    currentMovieTab = "coming";
} else {
    currentMovieTab = "now";
}

// 12. Display Now Showing movies on the movie page

function displayMoviePage(type) {
    currentMovieType = type;

    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if (type == "all" || m.type.toLowerCase() == type) {
            html += '<div id="moviepage" class="movie" data-index="' + nowshowing.indexOf(m) + '">' +
                    '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' +
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' +
                        '<span class="duration">' + m.type + '<br>' + m.language + ' · ' + m.duration + '</span>' +
                        '<span class="rating">★ ' + m.rating + '</span>' +
                    '</h6>' +
                    '</div>';
        }
    }

    document.getElementById("movie-list");

    if (movieList) {
        movieList.innerHTML = html;
    }
}

// 13. Display Coming Soon movies on the movie page

function displayComingSoon(type) {
    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if (type === "all" || m.type.toLowerCase() === type) {
            html += '<div id="moviepage" class="movie" data-index="' + comingsoon.indexOf(m) + '">' +
                    '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' +
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="type_date">' +
                        '<span class="type">' + m.type + '<br>' + m.language + '</span>' +
                        '<span class="date">🔔' + m.date + '</span>' +
                    '</h6>' +
                    '</div>';
        }
    }

    document.getElementById("soon-list");

    if (soonList) {
        soonList.innerHTML = html;
    }
}

// 14. Movie page card click events

// Click Now Showing movie card
var movieList = document.getElementById("movie-list");

if (movieList) {
    movieList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = nowshowing[card.dataset.index];

        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name) + "&tab=now";
    });
}

// Click Coming Soon movie card
var soonList = document.getElementById("soon-list");

if (soonList) {
    soonList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = comingsoon[card.dataset.index];

        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name) + "&tab=coming";
    });
}

// 15. Filter panel

// Open and Close Filter Box
function toogleFilterPanel() {
    var panel = document.getElementById("filter-panel");

    if (panel.style.display === "flex") {
        panel.style.display = "none";
    } else {
        panel.style.display = "flex";
    }
}

// Stores the movies that match the selected filters
var filteredMovies = [];

// Select Language
function chooseLanguage(language, button) {
    toggleFilter(selectedLanguages, language, button);
}

// Select Age Rating
function chooseAge(age, button) {
    toggleFilter(selectedAges, age, button);
}

// Select Genre
function chooseGenre(genre, button) {
    toggleFilter(selectedGenres, genre, button);
}

// 16. Filter selection

// Common function for all filters
function toggleFilter(array, value, button) {
    var index = array.indexOf(value);

    if (index === -1) {
        array.push(value);
        button.classList.add("selected");
    } else {
        array.splice(index, 1);
        button.classList.remove("selected");
    }

    refreshMovies();
}

// 17. Movie sorting

// Choose sorting method
function chooseSort(sort) {
    filterSort = sort;

    document.getElementById("sort-rating").classList.toggle("active", sort === "rating");
    document.getElementById("sort-az").classList.toggle("active", sort === "az");

    refreshMovies();
}

// 18. Get movies matching the selected filter

function getFilteredMovies() {
    var result = [];
    var movies;

    if (currentMovieTab === "now") {
        movies = nowshowing;
    } else {
        movies = comingsoon;
    }

    for (var i = 0; i < movies.length; i++) {
        var movie = movies[i];

        // Search by movie name
        var matchSearch = movie.name.toLowerCase().includes(searchKeyword);

        // Match selected language
        var matchLanguage = selectedLanguages.length === 0 ||
                            selectedLanguages.includes(movie.language);

        // Match selected age rating
        var matchAge = selectedAges.length === 0 ||
                       selectedAges.includes(movie.ageRating);

        // Match selected genre
        var matchGenre = selectedGenres.length === 0 ||
                         selectedGenres.includes(movie.type);

        // Match selected hall
        var matchHall = inHall(movie);

        if (matchLanguage && matchAge && matchGenre && matchHall && matchSearch) {
            result.push(movie);
        }
    }

    // Sort movies
    if (currentMovieTab === "now" && filterSort === "rating") {
        result.sort(function(a, b) {
            return Number(b.rating) - Number(a.rating);
        });

    } else {
        result.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    return result;
}

// 19. Refresh movie list

// Automatically update movie list
function refreshMovies() {
    filteredMovies = getFilteredMovies();

    if (currentMovieTab === "now") {
        displayMoviePage(currentMovieType);
    } else {
        displayComingSoon("all");
    }

    updateMovieCount();
    updateFilterCount();
    displaySelectedFilters();
}

// 20. Update filter button count

// Update Apply button count
function updateMovieCount() {
    var result = getFilteredMovies();

    var applyButton = document.getElementById("apply-filter-button");

    if (applyButton) {
        applyButton.textContent = "Show " + result.length + " movies";
    }
}

// Update number on filter icon
function updateFilterCount() {
    var count = selectedLanguages.length +
                selectedAges.length +
                selectedGenres.length;

    var total = document.getElementById("filterCount");

    if (total) {
        total.textContent = count;
        total.hidden = count === 0;
    }
}

// 21. Display selected filters

function displaySelectedFilters() {
    var selected = document.getElementById("selected-filters");

    if (!selected) {
        return;
    }

    selected.innerHTML = "";

    // Add language chips
    for (var i = 0; i < selectedLanguages.length; i++) {
        createFilterChip(selectedLanguages[i], "language");
    }

    // Add age chips
    for (var i = 0; i < selectedAges.length; i++) {
        createFilterChip(selectedAges[i], "age");
    }

    // Add genre chips
    for (var i = 0; i < selectedGenres.length; i++) {
        createFilterChip(selectedGenres[i], "genre");
    }

    // Add hall chip
    if (currentHall !== "All") {
        createFilterChip(currentHall, "hall");
    }

    // Add Clear all button
    if (selectedLanguages.length + selectedAges.length +
        selectedGenres.length > 0 || currentHall !== "All") {

        var clearButton = document.createElement("button");

        clearButton.className = "clear-filters";
        clearButton.textContent = "Clear all";
        clearButton.onclick = resetFilter;

        selected.appendChild(clearButton);

    } else {
        // No filters selected
    }
}

// Create an individual filter chip
function createFilterChip(value, type) {
    var selected = document.getElementById("selected-filters");

    var chip = document.createElement("button");

    chip.className = "filter-chip";
    chip.textContent = value + " ×";

    // Remove this filter when clicked
    chip.onclick = function() {
        removeFilter(value, type);
    };

    selected.appendChild(chip);
}

// 22. Remove selected filters

function removeFilter(value, type) {
    var array;

    if (type === "language") {
        array = selectedLanguages;

    } else if (type === "age") {
        array = selectedAges;

    } else if (type === "genre") {
        array = selectedGenres;

    } else if (type === "hall") {
        currentHall = "All";

        var hallButtons = document.querySelectorAll(".halls-card");

        hallButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        var allHallButton = document.querySelector('[data-hall="All"]');

        if (allHallButton) {
            allHallButton.classList.add("selected");
        }
    }

    if (type !== "hall") {
        var index = array.indexOf(value);

        if (index !== -1) {
            array.splice(index, 1);
        }
    }

    // Remove selected appearance from its button
    var buttons = document.querySelectorAll(
        "#filter-panel .filter-options button"
    );

    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].textContent.trim() === value) {
            buttons[i].classList.remove("selected");
        }
    }

    refreshMovies();
}

// 23. Apply filters

function applyFilter() {
    refreshMovies();

    document.getElementById("filter-panel").style.display = "none";
}

// 24. Reset all filters

function resetFilter() {
    selectedLanguages = [];
    selectedAges = [];
    selectedGenres = [];
    filterSort = "rating";
    currentHall = "All";

    var buttons = document.querySelectorAll("#filter-panel .filter-options button");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }

    // Reset all hall buttons
    var hallButtons = document.querySelectorAll(".halls-card");

    hallButtons.forEach(function(btn) {
        btn.classList.remove("selected");
    });

    // Highlight only All Hall
    var allHallButton = document.querySelector('[data-hall="All"]');

    if (allHallButton) {
        allHallButton.classList.add("selected");
    }

    // Restore default sorting
    document.getElementById("sort-rating").classList.add("active");
    document.getElementById("sort-az").classList.remove("active");

    // Remove selected filter chips
    document.getElementById("selected-filters").innerHTML = "";

    // Restore all movies
    filteredMovies = getFilteredMovies();

    refreshMovies();
}

// 25. Initialise movie filters

filteredMovies = nowshowing.slice();

updateMovieCount();
updateFilterCount();

// 26. Get movie page elements

// Homepage
var homeMovieList = document.getElementById("home-movie-list");
var homeSoonList = document.getElementById("home-soon-list");

// Movie page
var movieList = document.getElementById("movie-list");
var soonList = document.getElementById("soon-list");

// 27. Display homepage movies

if (homeMovieList) {
    showNowshowing("all");
}

if (homeSoonList) {
    showComingsoon("all");
}

// 28. Initialise movie page tabs

if (movieList && soonList) {
    var tabs = document.querySelectorAll(".movie-tab");
    var selectedButton = null;

    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].textContent.trim().toLowerCase().includes(currentMovieTab)) {
            selectedButton = tabs[i];
        }
    }

    chooseMovieTab(currentMovieTab, selectedButton);
}

// 29. Movie search

var searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchKeyword = searchInput.value.toLowerCase().trim();
        refreshMovies();
    });
}

// 30. Hall selection

function chooseHall(hall, button) {
    currentHall = hall;

    var buttons = document.querySelectorAll(".halls-card");

    buttons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    if (button) {
        button.classList.add("selected");
    }

    // Show only the movies for this hall
    refreshMovies();
}

// 31. Open movie page with a selected hall

// Open page with hall already chosen from halls.html page
var hallParam = new URLSearchParams(window.location.search).get("hall");

if (hallParam && hallMovies[hallParam]) {
    var hallButton = document.querySelector('[data-hall="' + hallParam + '"]');

    chooseHall(hallParam, hallButton);

    // Automatically scroll to the selected hall
    if (hallButton) {
        hallButton.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    }

} else {
    // Show all halls
    chooseHall("All", document.querySelector('[data-hall="All"]'));
}

// 32. Display available halls according to selected movie

function displayAvailableHalls(movieName) {
    var hallGroups = document.querySelectorAll(".hall-group");

    for (var i = 0; i < hallGroups.length; i++) {
        var hallType = hallGroups[i].dataset.hall;

        // Get movies belonging to this hall
        var movies = hallMovies[hallType];

        // Check whether the selected movie belongs to this hall
        if (movies && movies.includes(movieName)) {
            hallGroups[i].style.display = "block";

        } else {
            hallGroups[i].style.display = "none";
        }
    }
}

// 33. Standard showtimes

var standardTimes = [
    { time: "12:00 AM", status: "selling" },
    { time: "1:00 AM", status: "selling" },
    { time: "10:00 AM", status: "available" },
    { time: "10:30 AM", status: "sold-out" },
    { time: "1:00 PM", status: "available" },
    { time: "3:45 PM", status: "selling" },
    { time: "5:30 PM", status: "sold-out" },
    { time: "6:15 PM", status: "available" },
    { time: "9:00 PM", status: "available" },
    { time: "11:30 PM", status: "sold-out" }
];

// 34. Special showtimes

var specialTimes = [
    { time: "11:00 AM", status: "available" },
    { time: "12:30 PM", status: "available" },
    { time: "2:00 PM", status: "sold-out" },
    { time: "5:00 PM", status: "selling" },
    { time: "8:30 PM", status: "available" },
    { time: "10:00 PM", status: "sold-out" }
];

// Combine two sets of showtimes
// Combine and sort two sets of showtimes
function combineTimes(first, second) {
    return first.concat(second).sort(function(a, b) {

        function convertToMinutes(time) {
            var parts = time.match(/(\d+):(\d+)\s*(AM|PM)/i);

            var hours = parseInt(parts[1]);
            var minutes = parseInt(parts[2]);
            var period = parts[3].toUpperCase();

            if (period === "AM" && hours === 12) {
                hours = 0;
            } else if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            return hours * 60 + minutes;
        }

        return convertToMinutes(a.time) - convertToMinutes(b.time);
    });
}

// 35. Filter past showtimes

function filterPastShowtimes(times, selectedDate) {
    var now = new Date();

    // Get today's date
    var today = getDateKey(now);

    // If selected date is in the future, show all showtimes
    if (selectedDate > today) {
        return times;
    }

    // If selected date is today, filter past showtimes
    if (selectedDate === today) {
        var currentMinutes = now.getHours() * 60 + now.getMinutes();

        return times.filter(function(show) {
            var parts = show.time.match(/(\d+):(\d+)\s*(AM|PM)/i);

            var hours = parseInt(parts[1]);
            var minutes = parseInt(parts[2]);
            var period = parts[3].toUpperCase();

            // Convert to 24-hour format
            if (period === "AM" && hours === 12) {
                hours = 0;
            } else if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            var showMinutes = hours * 60 + minutes;

            // Only display upcoming showtimes
            return showMinutes > currentMinutes;
        });
    }

    return times;
}

// 36. Create dates for showtimes

function createDates(day1, day2, day3) {
    const today = new Date();

    function formatDate(date) {
        return date.getFullYear() + "-" +
               String(date.getMonth() + 1).padStart(2, "0") + "-" +
               String(date.getDate()).padStart(2, "0");
    }

    return {
        [formatDate(today)]: day1,
        [formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))]: day2,
        [formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2))]: day3
    };
}

// 37. Get ticket status

function getTicketStatus(ticketDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const date = new Date(ticketDate + "T00:00:00");

    if (date < today) {
        return "History";
    } else if (date > today) {
        return "Coming Soon";
    } else {
        return "Today";
    }
}

// 38. Create movie showtimes

function createMovieShowtimes(pyramid, square) {
    return {
        "Sunway Pyramid": pyramid,
        "Sunway Square": square
    };
}


// 39. Movie showtime data

// Now Showing & Prebook
var showtimeData = {

    "Spider-Man: Brand New Day": createMovieShowtimes(

        // Sunway Pyramid
        createDates(
            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Screen X": specialTimes,
                "IMAX": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": specialTimes,
                "IMAX": specialTimes
            }
        ),

        // Sunway Square
        createDates(
            {
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "IMAX": specialTimes,
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Dolby": specialTimes
            }
        )
    ),

    "Mikael: Pemburu Dua Alam": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": standardTimes
            },

            {
            },

            {
                "Dolby": specialTimes
            }
        )
    ),

    "Moana 2": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "IMAX": specialTimes,
                "Junior": standardTimes,
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "IMAX": specialTimes,
                "Dolby": specialTimes,
                "Screen X": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes,
                "Screen X": specialTimes
            }
        )
    ),

    "Inside Out 2": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        ),

        createDates(
            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "The Shadow's Edge": createMovieShowtimes(
        createDates(
            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": specialTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Clayface": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": standardTimes
            }
        )
    ),

    "Sunshine Women's Choir": createMovieShowtimes(
        createDates(
            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Mission: Impossible-Dead Reckoning": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Screen X": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Screen X": standardTimes
            },

            {
                "Screen X": standardTimes
            }
        )
    ),

    "Avengers: Infinity War": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "IMAX": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "Obsession": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            },

            {
                "IMAX": combineTimes(standardTimes, specialTimes)
            },

            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "Resident Evil": createMovieShowtimes(
        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes),
                "Screen X": specialTimes
            },

            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Screen X": standardTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "My Love": createMovieShowtimes(
        createDates({}, {}, {}),

        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Minions & Monsters": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes
            }
        )
    ),

    "Toy Story 5": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": combineTimes(standardTimes, specialTimes)
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Hi, Mom": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Dear You": createMovieShowtimes(
        createDates({}, {}, {}),

        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Annabelle": createMovieShowtimes(
        createDates(
            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            }
        )
    ),

    "The Odyssey": createMovieShowtimes(
        createDates(
            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": specialTimes
            },

            {
                "Dolby": specialTimes,
                "Screen X": standardTimes,
                "IMAX": specialTimes
            },

            {
                "IMAX": specialTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            }
        )
    ),
};