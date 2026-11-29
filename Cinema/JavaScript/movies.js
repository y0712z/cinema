var currentMovieTab = "now";
var currentMovieType = "all";
var selectedLanguages = [];
var selectedAges = [];
var selectedGenres = [];
var filterSort = "rating";
var searchKeyword = "";

//filter halls
var hallMovies = {
    Dolby: [
        "Mikael: Pemburu Dua Alam", "Clayface", "Dear You", "Hi, Mom", "My Love", "Sunshine Women's Choir", "Obsession"
    ],
    Junior: [
        "Inside Out 2", "Minions & Monsters", "Moana 2", "Toy Story 5"
    ],
    IMAX: [
        "Spider-Man: Brand New Day", "Avengers: Infinity War", "The Shadow's Edge"
    ],
    ScreenX: [
        "Resident Evil", "Mission: Impossible-Dead Reckoning"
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

// Now Showing Movies
// Movie List
var nowshowing = [
    { name: "Spider-Man: Brand New Day", type: "Action", duration: "2h 25m", rating:"5.0", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/spiderman_poster.jpg", synopsis: "Peter Parker faces his toughest challenges yet as new enemies emerge, putting his life and the city he loves at risk."},
    { name: "Avengers: Infinity War", type: "Action", duration: "2h 45m", rating:"4.7", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/avengers.jpg"},
    { name: "Mikael: Pemburu Dua Alam", type: "Action", duration: "2h", rating:"4.5", language:"Malay", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/mikael.jpg"},
    { name: "Mission: Impossible-Dead Reckoning", type: "Action", duration: "2h 43m", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", rating:"4.9", image:"../Images/Movies/now_showing/mission_impossible_poster.jpg"},
    { name: "Inside Out 2", type: "Animation", duration: "1h 36m", rating:"4.6", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/inside_out.jpg"},
    { name: "Minions & Monsters", type: "Animation", duration: "1h 29m", rating:"4.5", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/minions.jpg"},
    { name: "Moana 2", type: "Animation", duration: "1h 40m", rating:"5.0", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/moana.jpg"},
    { name: "Toy Story 5", type: "Animation", duration: "1h 42m", rating:"4.5", language:"English", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/toy_story_poster.jpg"},
    { name: "Dear You", type: "Drama", duration: "1h 58m", rating:"4.2", language:"Mandarin", age:"../Images/Logo and Icon/age_u.png", ageRating: "U", image:"../Images/Movies/now_showing/dear_you.jpg"},
    { name: "Hi, Mom", type: "Drama", duration: "2h 8m", rating:"4.4", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/hi_mom.webp"},
    { name: "My Love", type: "Drama", duration: "2h 25m", rating:"4.6", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/my_love.webp"},
    { name: "Sunshine Women's Choir", type: "Drama", duration: "2h 14m", rating:"5.0", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/sunshine_women_choir.jpg"},
    { name: "Clayface", type: "Thriller", duration: "1h 50m", rating:"4.8", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/clayface.webp"},
    { name: "Obsession", type: "Thriller", duration: "1h 48m", rating:"4.7", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/obsession.jpg"},
    { name: "The Shadow's Edge", type: "Thriller", duration: "2h 21m", rating:"5.0", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/now_showing/shadow_edge.jpg"},
    { name: "Resident Evil", type: "Thriller", duration: "1h 34m", rating:"4.6", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/now_showing/resident_evil_poster.jpg"},
];

// Show the movies based on type
function showNowshowing(type) {
    var html = "";

    for (var i = 0; i < nowshowing.length; i++) {
        var m = nowshowing [i];

        if ((type == "all" || m.type.toLowerCase() == type) && inHall(m)) {
            html += '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' + 
                        '<span class="duration">' + m.type + ' · ' + m.duration + '</span>'  + 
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

// Tab clicks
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


// Book and Cart buttons
var homeMovieList = document.getElementById("home-movie-list");

if (homeMovieList){
    homeMovieList.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;

    var movie = nowshowing[btn.dataset.index];

    if (btn.classList.contains("book")) {
        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name);
    }

});
}

// Coming Soon Movies
// Movie List
var comingsoon = [
    { name: "All In", type: "Comedy", date: "12 Dec", language:"Mandarin", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/all_in.jpg"},
    { name: "Annabelle", type: "Horror", date: "19 Dec", language:"English", age:"../Images/Logo and Icon/age_18.png", ageRating: "18", image:"../Images/Movies/coming_soon/annabelle.jpg"},
    { name: "The Backrooms", type: "Sci-Fi", date: "26 Dec", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/backrooms.jpg"},
    { name: "La La Land", type: "Romance", date: "28 Dec", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/lalaland.jpg"},
    { name: "The Odyssey", type: "Action", date: "30 Dec", language:"English", age:"../Images/Logo and Icon/age_p13.png", ageRating: "P13", image:"../Images/Movies/coming_soon/odyssey.jpg"},
   
];

// Show the movies based on type
function showComingsoon(type) {
    var html = "";

    for (var i = 0; i < comingsoon.length; i++) {
        var m = comingsoon [i];

        if(type == "all" || m.type.toLowerCase() == type) {
            html += '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                     '<h6 class="type_date">' + 
                        '<span class="type">' + m.type + '</span>'  + 
                        '<span class="date">🔔' + m.date + '</span>' +
                        '</h6>' +            
                    '<div class="movie_buttons">' + 
                        '<button class="remind" data-index="' + i + '">' + 
                            '<span class="text"><b>Remind me</b></span>' + 
                            '<span class="icon"><img src="../Images/Logo and Icon/reminder_icon.svg"></span>' +
                        '</button>' +
                    '</div>' +
                    '</div>';

        }
    }

    document.getElementById("home-soon-list").innerHTML = html;
}

// Remind button
var remind = [];

var homeSoonList= document.getElementById("home-soon-list");

if (homeSoonList){
    homeSoonList.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;

    var movie = comingsoon[btn.dataset.index];

    if (btn.classList.contains("remind")) {
        remind.push(movie);
        showPopup(
            "Reminder Set!",
            "We'll remind you about ",
            "../Images/Logo and Icon/reminder_icon.svg",
            "reminder",
            movie.name + "!"
        );
    }
});
}

// Choose movie category
function chooseMovieTab(tab, button) {

    currentMovieTab = tab;

    var tabs = document.querySelectorAll(".movie-tab");

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    if(button) {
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

var tabParam = new URLSearchParams(window.location.search).get("tab");

if (tabParam === "coming") {
    currentMovieTab = "coming";
} else {
    currentMovieTab = "now";
}

// Show the showing now movies
function displayMoviePage(type) {
    
    currentMovieType = type;

    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if(type == "all" || m.type.toLowerCase() == type) {
            html += '<div id="moviepage" class="movie" data-index="' + nowshowing.indexOf(m) + '">' +
                    '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' + 
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' + 
                        '<span class="duration">' + m.type + '<br>' + m.language + ' · ' + m.duration + '</span>'  + 
                        '<span class="rating">★ ' + m.rating + '</span>' +
                    '</h6>' +
                    '</div>';
        }
    }

    document.getElementById("movie-list");

    if(movieList) {
        movieList.innerHTML = html;
    }
}

// Show the coming soon movies
function displayComingSoon(type) {
    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if(type === "all" || m.type.toLowerCase() === type) {
            html += '<div id="moviepage" class="movie" data-index="' + comingsoon.indexOf(m) + '">' +
                  '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' + 
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                     '<h6 class="type_date">' + 
                        '<span class="type">' + m.type + '<br>' + m.language + '</span>'  + 
                        '<span class="date">🔔' + m.date + '</span>' +
                    '</h6>' +            
                    '</div>';

        }
    }

    document.getElementById("soon-list");

    if(soonList) {
        soonList.innerHTML = html;
    }
}

// Movie page - Click Now Showing Movie Card
var movieList = document.getElementById("movie-list");

if (movieList) {
    movieList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = nowshowing[card.dataset.index];

        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name);
    });
}

// Movie page - Click Coming Soon Movie Card
var soonList = document.getElementById("soon-list");

if (soonList) {
    soonList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = comingsoon[card.dataset.index];

        window.location.href = "comingsoon.html?movie=" + encodeURIComponent(movie.name);
    });
}

// Open and Close Filter Box 
function toogleFilterPanel(){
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

// Choose sorting method
function chooseSort(sort) {
    filterSort = sort;

    document.getElementById("sort-rating").classList.toggle("active", sort === "rating");
    document.getElementById("sort-az").classList.toggle("active", sort === "az");

    refreshMovies();
}

// Get matching movies
function getFilteredMovies() {

    var result = [];
    
    var movies;

    if(currentMovieTab === "now") {
        movies = nowshowing;
    } else {
        movies = comingsoon;
    }

    for (var i = 0; i < movies.length; i++) {

        var movie = movies[i];

        // Search by movie name
        var matchSearch = movie.name.toLowerCase().includes(searchKeyword);

         // Search by genre (Now Showing only)
        if (currentMovieTab === "now") {
            matchSearch = matchSearch ||
                movie.type.toLowerCase().includes(searchKeyword);
        }

        var matchLanguage = selectedLanguages.length === 0 ||
                            selectedLanguages.includes(movie.language);

        var matchAge = selectedAges.length === 0 ||
                       selectedAges.includes(movie.ageRating);

        var matchGenre = selectedGenres.length === 0 ||
                        selectedGenres.includes(movie.type);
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

// Update Apply button count
function updateMovieCount() {

    var result = getFilteredMovies();

    var applyButton = document.getElementById("apply-filter-button");
    
    if(applyButton){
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

// Apply filters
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

    if (currentHall !== "All"){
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

// Remove one selected filter
function removeFilter(value, type) {

    var array;

    if (type === "language") {
        array = selectedLanguages;
    } else if (type === "age") {
        array = selectedAges;
    } else if (type === "genre") {
        array = selectedGenres;
    } else if (type === "hall"){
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

function applyFilter() {
   
    refreshMovies();

    document.getElementById("filter-panel").style.display = "none";

}


// Reset all filters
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

filteredMovies = nowshowing.slice();

updateMovieCount();
updateFilterCount();

// Homepage
var homeMovieList = document.getElementById("home-movie-list"); 
var homeSoonList = document.getElementById("home-soon-list");

// Moviepage
var movieList = document.getElementById("movie-list");
var soonList = document.getElementById("soon-list");

if (homeMovieList){
    showNowshowing("all");
} 

if (homeSoonList){
    showComingsoon("all");
}


if (movieList && soonList){
    var tabs = document.querySelectorAll(".movie-tab");
    var selectedButton = null;

    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].textContent.trim().toLowerCase().includes(currentMovieTab)) {
            selectedButton = tabs[i];
        }
    }

    chooseMovieTab(currentMovieTab, selectedButton);

}


var searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchKeyword = searchInput.value.toLowerCase().trim();
        refreshMovies();
    });
}

//choose hall
function chooseHall(hall, button) {
    currentHall = hall;

    var buttons = document.querySelectorAll(".halls-card");

    buttons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    if (button) {
        button.classList.add("selected");
    }

    // show only the movies for this hall
    refreshMovies();
}

// open page with hall already chosen from halls.html page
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
    // show all halls
    chooseHall("All", document.querySelector('[data-hall="All"]'));
}