/* =====================================
   REVIEW SYSTEM
===================================== */

// Get saved reviews
var reviews = JSON.parse(localStorage.getItem("reviews")) || [];

// Current movie displayed on booking page
var currentReviewMovie = "";


/* =====================================
   1. PROFILE PAGE - SUBMIT REVIEW
===================================== */

// Get HTML elements
var movieSelect = document.getElementById("movieSelect");
var stars = document.getElementById("stars");
var chips = document.querySelectorAll(".chip");
var reviewText = document.getElementById("reviewText");
var postBtn = document.getElementById("postBtn");
var message = document.getElementById("message");

var selectedRating = 0;
var selectedChips = [];

// Check whether review form exists
if (movieSelect && stars && postBtn) {

    // Populate movie selection
    var watchedMovies = myOrders.filter(function(order) {
        return isPast(order);
    });

    watchedMovies.forEach(function(order) {
        var option = document.createElement("option");

        option.value = order.movie;
        option.textContent = order.movie;

        movieSelect.appendChild(option);
}   );

    // Create 5 stars
    for (var i = 1; i <= 5; i++) {

        var star = document.createElement("span");

        star.textContent = "★";
        star.dataset.rating = i;
        star.classList.add("star");

        stars.appendChild(star);
    }

    // Select rating
    stars.addEventListener("click", function(event) {

        if (event.target.classList.contains("star")) {

            selectedRating = Number(event.target.dataset.rating);

            updateStars();
        }
    });

    // Update star appearance
    function updateStars() {

        var allStars = stars.querySelectorAll(".star");

        allStars.forEach(function(star) {

            var rating = Number(star.dataset.rating);

            if (rating <= selectedRating) {
                star.classList.add("active");
            } else {
                star.classList.remove("active");
            }
        });
    }

    // Select experience chips
    chips.forEach(function(chip) {

        chip.addEventListener("click", function() {

            chip.classList.toggle("selected");

            var experience = chip.textContent.trim();

            if (selectedChips.includes(experience)) {

                selectedChips = selectedChips.filter(function(item) {
                    return item !== experience;
                });

            } else {

                selectedChips.push(experience);
            }
        });
    });

    // Post review
    postBtn.addEventListener("click", function() {

        var movie = movieSelect.value;
        var review = reviewText.value.trim();

        // Validate inputs
        if (movie === "" || selectedRating === 0 || review === "") {

            message.textContent =
                "Please select a movie, rating and write a review.";

            return;
        }

        // Get current logged-in user
        var currentUser = getData("currentUser");

        var newReview = {

            username: currentUser.username,

            movie: movie,
            rating: selectedRating,
            experiences: [...selectedChips],
            comment: review,
            date: new Date().toLocaleDateString()
        };

        // Save review
        reviews.push(newReview);

        localStorage.setItem("reviews", JSON.stringify(reviews));

        // Reset form
        selectedRating = 0;
        selectedChips = [];

        updateStars();

        chips.forEach(function(chip) {
            chip.classList.remove("selected");
        });

        reviewText.value = "";

        message.textContent =
            "Your review has been posted successfully!";

    });
}


/* =====================================
   2. CREATE REVIEW CARD
===================================== */

function createReviewCard(review, index) {

    var card = document.createElement("div");
    card.classList.add("review-card");

    var title = document.createElement("h3");
    title.textContent = review.movie;

    var rating = document.createElement("p");
    rating.classList.add("review-rating");

    rating.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    var experience = document.createElement("p");
    experience.classList.add("review-experience");

    experience.textContent =
        (review.experiences || []).join(" • ");

    var comment = document.createElement("p");
    comment.classList.add("review-comment");

    comment.textContent = review.comment;

    var date = document.createElement("small");
    date.textContent = review.date;

    card.appendChild(title);
    card.appendChild(rating);
    card.appendChild(experience);
    card.appendChild(comment);
    card.appendChild(date);

    // Check review owner
    var currentUser = getData("currentUser");

    if (currentUser && review.username === currentUser.username) {

        var deleteBtn = document.createElement("button");

        deleteBtn.textContent = "🗑 Delete";
        deleteBtn.classList.add("delete-review");

        deleteBtn.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this review?")) {

                reviews.splice(index, 1);

                localStorage.setItem(
                    "reviews",
                    JSON.stringify(reviews)
                );

                displayAllReviews();

                if (currentReviewMovie !== "") {
                    displayMovieReviews(currentReviewMovie);
                }
            }
        });

        card.appendChild(deleteBtn);
    }

    return card;
}

/* UPDATE RATING SUMMARY */
function updateRatingSummary(filteredReviews) {
    var averageElement = document.getElementById("average-rating");
    var starsElement = document.getElementById("summary-stars");
    var totalElement = document.getElementById("total-reviews");
    var breakdownElement = document.getElementById("rating-breakdown");

    // Check whether the rating summary exists
    if (!averageElement || !starsElement || !totalElement || !breakdownElement) {
        return;
    }

    var total = filteredReviews.length;

    // No reviews
    if (total === 0) {
        averageElement.textContent = "0.0";
        starsElement.textContent = "☆☆☆☆☆";
        totalElement.textContent = "0 reviews";
        breakdownElement.innerHTML = "";
        return;
    }

    // Calculate average rating
    var totalRating = 0;

    filteredReviews.forEach(function(review) {
        totalRating += Number(review.rating);
    });

    var average = totalRating / total;

    averageElement.textContent = average.toFixed(1);

    // Display average stars
    var roundedRating = Math.round(average);

    starsElement.textContent =
        "★".repeat(roundedRating) +
        "☆".repeat(5 - roundedRating);

    // Display total reviews
    totalElement.textContent =
        total + (total === 1 ? " review" : " reviews");

    // Calculate rating breakdown
    breakdownElement.innerHTML = "";

    for (var rating = 5; rating >= 1; rating--) {

        var count = filteredReviews.filter(function(review) {
            return Number(review.rating) === rating;
        }).length;

        var percentage = (count / total) * 100;

        var row = document.createElement("div");
        row.classList.add("rating-row");

        row.innerHTML = `
            <span>${rating} ★</span>

            <div class="rating-bar">
                <div class="rating-fill" style="width: ${percentage}%"></div>
            </div>

            <span>${Math.round(percentage)}%</span>
        `;

        breakdownElement.appendChild(row);
    }
}

/* =====================================
   3. BOOKING PAGE - SPECIFIC MOVIE
===================================== */

function displayMovieReviews(movieName) {
    var reviewList = document.getElementById("movie-reviews");

    if (!reviewList) return;

    currentReviewMovie = movieName;
    reviewList.innerHTML = "";

    var filteredReviews = reviews.filter(function(review) {
        return review.movie === movieName;
    });

    // Update rating summary
    updateRatingSummary(filteredReviews);

    // Display review cards
    filteredReviews.forEach(function(review) {
        var originalIndex = reviews.indexOf(review);
        var card = createReviewCard(review, originalIndex);

        reviewList.appendChild(card);
    });

    // Display message if there are no reviews
    if (filteredReviews.length === 0) {
        var emptyMessage = document.createElement("p");

        reviewList.appendChild(emptyMessage);
    }
}


/* =====================================
   4. HOMEPAGE - ALL REVIEWS
===================================== */

function displayAllReviews() {

    var reviewList = document.getElementById("all-reviews");

    if (!reviewList) {
        return;
    }

    reviewList.innerHTML = "<h2>Customer Reviews</h2>";

    // Newest reviews first
    var reversedReviews = [...reviews].reverse();

    reversedReviews.forEach(function(review) {

        var originalIndex = reviews.indexOf(review);

        var card = createReviewCard(review, originalIndex);

        reviewList.appendChild(card);

    });

    // Display message if no reviews
    if (reversedReviews.length === 0) {

        var emptyMessage = document.createElement("p");

        reviewList.appendChild(emptyMessage);
    }
}


/* =====================================
   5. INITIALISE REVIEWS
===================================== */

// Homepage
displayAllReviews();


// Update reviews when localStorage changes
window.addEventListener("storage", function(event) {

    if (event.key === "reviews") {

        reviews = JSON.parse(event.newValue) || [];

        displayAllReviews();

        if (currentReviewMovie !== "") {
            displayMovieReviews(currentReviewMovie);
        }
    }
});