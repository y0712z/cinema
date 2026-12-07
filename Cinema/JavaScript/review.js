/* =====================================
   REVIEW SYSTEM
===================================== */

// Get saved reviews
function getSavedReviews() {
    try {
        const saved = JSON.parse(localStorage.getItem("reviews"));
        return Array.isArray(saved) ? saved : [];
    }
    catch (error) {
        return [];
    }
}

// Load reviews saved by registered users
var reviews = getSavedReviews();

// Current movie displayed on booking page
var currentReviewMovie = "";

// Get current logged-in user
function getReviewUser() {
    return isLoggedIn ? me : {};
}

// Check whether the user is logged in
function reviewUserLoggedIn() {
    const user = getReviewUser();
    return Boolean(user.username);
}

// Standardise old and new review data
function standardiseReview(review) {
    return {
        username: review.username || "",
        movie: review.movie || "",
        rating: Number(review.rating) || 0,
        experiences: review.experiences || review.tags || [],
        comment: review.comment || review.text || "",
        date: review.date || "Date unavailable"
    };
}

// Make sure all reviews use the same format
reviews = reviews.map(standardiseReview);

/* =====================================
   2. CREATE REVIEW CARD
===================================== */

function createReviewCard(review, index, clickable = true) {

    const card = document.createElement("div");
    card.classList.add("review-card");

    if (clickable) {
        card.classList.add("clickable");

        card.addEventListener("click", function () {
            const movieName = encodeURIComponent(review.movie);
            window.location.href = "booking.html?movie=" + movieName + "#review-section";
        });
    }

    // Username section
    const userInfo = document.createElement("div");
    userInfo.classList.add("review-user");

    // User avatar
    const avatar = document.createElement("div");
    avatar.classList.add("review-avatar");

    // Display first two letters of username
    avatar.textContent = review.username
        ? review.username.slice(0, 2).toUpperCase()
        : "?";

    // Apply same profile colour
    avatar.style.backgroundColor = getProfileColor(review.username);

    // Make text white
    avatar.style.color = "white";
    
    // Username and date container
    const userDetails = document.createElement("div");
    userDetails.classList.add("review-user-details");

    // Username
    const username = document.createElement("h3");
    username.classList.add("review-username");
    username.textContent = review.username || "Anonymous";

    // Review date
    const date = document.createElement("small");
    date.classList.add("review-date");
    date.textContent = review.date;

    // Put username and date together
    userDetails.appendChild(username);
    userDetails.appendChild(date);

    // Put avatar and user details together
    userInfo.appendChild(avatar);
    userInfo.appendChild(userDetails);

    // Movie title
    const title = document.createElement("h3");
    title.classList.add("review-movie");
    title.textContent = review.movie;

    // Star rating
    const rating = document.createElement("p");
    rating.classList.add("review-rating");

    rating.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    // Experience tags
    const experience = document.createElement("p");
    experience.classList.add("review-experience");

    experience.textContent =
        (review.experiences || []).join(" • ");

    // Review comment
    const comment = document.createElement("p");
    comment.classList.add("review-comment");
    comment.textContent = review.comment;

    // Add elements to card
    card.appendChild(userInfo);
    card.appendChild(title);
    card.appendChild(rating);
    card.appendChild(experience);
    card.appendChild(comment);

    // Check review owner
    const currentUser = getReviewUser();

    if (currentUser.username &&
        review.username === currentUser.username) {

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "🗑";
        deleteBtn.classList.add("delete-review");

        deleteBtn.addEventListener("click", function(event) {

             event.stopPropagation();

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


/* =====================================
   3. UPDATE RATING SUMMARY
===================================== */

function updateRatingSummary(filteredReviews) {

    const averageElement = document.getElementById("average-rating");
    const starsElement = document.getElementById("summary-stars");
    const totalElement = document.getElementById("total-reviews");
    const breakdownElement = document.getElementById("rating-breakdown");

    // Check whether rating summary exists
    if (!averageElement || !starsElement ||
        !totalElement || !breakdownElement) {
        return;
    }

    const total = filteredReviews.length;


    // No reviews
    if (total === 0) {

        averageElement.textContent = "0.0";
        starsElement.textContent = "☆☆☆☆☆";
        totalElement.textContent = "0 reviews";

        breakdownElement.innerHTML = "";

        return;
    }


    // Calculate average rating
    let totalRating = 0;

    filteredReviews.forEach(function(review) {
        totalRating += Number(review.rating);
    });

    const average = totalRating / total;

    averageElement.textContent = average.toFixed(1);


    // Display average stars
    const roundedRating = Math.round(average);

    starsElement.textContent =
        "★".repeat(roundedRating) +
        "☆".repeat(5 - roundedRating);


    // Display total reviews
    totalElement.textContent =
        total + (total === 1 ? " review" : " reviews");


    // Calculate rating breakdown
    breakdownElement.innerHTML = "";

    for (let rating = 5; rating >= 1; rating--) {

        const count = filteredReviews.filter(function(review) {

            return Number(review.rating) === rating;

        }).length;

        const percentage = (count / total) * 100;


        const row = document.createElement("div");
        row.classList.add("rating-row");

        const label = document.createElement("span");
        label.textContent = rating + " ★";

        const bar = document.createElement("div");
        bar.classList.add("rating-bar");

        const fill = document.createElement("div");
        fill.classList.add("rating-fill");

        fill.style.width = percentage + "%";

        bar.appendChild(fill);

        const percentText = document.createElement("span");
        percentText.textContent = Math.round(percentage) + "%";


        row.appendChild(label);
        row.appendChild(bar);
        row.appendChild(percentText);

        breakdownElement.appendChild(row);
    }
}


/* =====================================
   4. BOOKING PAGE - SPECIFIC MOVIE
===================================== */

function displayMovieReviews(movieName) {

    const reviewList = document.getElementById("movie-reviews");

    if (!reviewList) {
        return;
    }

    currentReviewMovie = movieName;

    reviewList.innerHTML = "";


    // Get reviews for selected movie
    const filteredReviews = reviews.filter(function(review) {

        return review.movie === movieName;
    });


    // Update rating summary
    updateRatingSummary(filteredReviews);


    // Display review cards
    filteredReviews.forEach(function(review) {

        const originalIndex = reviews.indexOf(review);

        const card = createReviewCard(review, originalIndex, false);

        reviewList.appendChild(card);
    });


    // Display message if there are no reviews
    if (filteredReviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No reviews yet. Be the first to review this movie!";

        reviewList.appendChild(emptyMessage);
    }
}



/* =====================================
   5. HOMEPAGE - ALL REVIEWS
===================================== */

function displayAllReviews() {

    const reviewList = document.getElementById("review-list");

    if (!reviewList) {
        return;
    }

    reviewList.innerHTML = "";

    // Sort reviews from latest date to oldest date
    const sortedReviews = [...reviews].sort(function(a, b) {

        const dateA = new Date(a.date.split("/").reverse().join("-"));
        const dateB = new Date(b.date.split("/").reverse().join("-"));

        return dateB - dateA;
    });

    sortedReviews.forEach(function(review) {

        const originalIndex = reviews.indexOf(review);

        const card = createReviewCard(review, originalIndex);

        reviewList.appendChild(card);
    });

    if (sortedReviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No customer reviews yet.";

        reviewList.appendChild(emptyMessage);
    }
}


/* =====================================
   6. INITIALISE REVIEWS
===================================== */

// Homepage
displayAllReviews();

const reviewContainer = document.getElementById("review-list");

// Update reviews when localStorage changes
window.addEventListener("storage", function(event) {

    if (event.key === "reviews") {

        reviews = getSavedReviews().map(standardiseReview);

        displayAllReviews();

        if (currentReviewMovie !== "") {
            displayMovieReviews(currentReviewMovie);
        }
    }
});

/* =====================================
   7. HOMEPAGE - REVIEW SCROLL BUTTONS
===================================== */

const reviewWrapper = document.getElementById("review-scroll");

if (reviewWrapper) {

    const reviewList = reviewWrapper.querySelector(".horizontal-scroll");
    const prevBtn = reviewWrapper.querySelector(".scroll-btn.prev");
    const nextBtn = reviewWrapper.querySelector(".scroll-btn.next");

    // Scroll left
    prevBtn.addEventListener("click", function() {

        reviewList.scrollBy({
            left: -365,
            behavior: "smooth"
        });

    });

    // Scroll right
    nextBtn.addEventListener("click", function() {

        reviewList.scrollBy({
            left: 365,
            behavior: "smooth"
        });

    });
}

