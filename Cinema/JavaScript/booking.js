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

} else if (movieInfo) {

    movieInfo.textContent = "Movie not found.";

}