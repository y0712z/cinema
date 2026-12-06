/* =====================================
   REVIEW SYSTEM
===================================== */

// Check demo mode from URL
const reviewDemoMode = new URLSearchParams(window.location.search).get("demo");
const reviewIsDemo = (reviewDemoMode === "user" || reviewDemoMode === "guest");

// Sample reviews for demo
const demoReviews = [
    {
        username: "alex",
        movie: "Toy Story 5",
        rating: 5,
        experiences: ["Funny", "Emotional", "Family-friendly"],
        comment: "A wonderful movie! The story was funny and touching.",
        date: "01/12/2026"
    },
    {
        username: "sarah",
        movie: "Toy Story 5",
        rating: 4,
        experiences: ["Enjoyable", "Great animation"],
        comment: "Really enjoyed watching this with my family.",
        date: "02/12/2026"
    },
    {
        username: "james",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Emotional", "Meaningful"],
        comment: "A beautiful movie with an important message.",
        date: "25/11/2026"
    },
    {
        username: "mia",
        movie: "Spider-Man: Brand New Day",
        rating: 4,
        experiences: ["Action-packed", "Exciting"],
        comment: "The action scenes were amazing!",
        date: "03/12/2026"
    },

    {
    username: "drjavid",
    movie: "Toy Story 5",
    rating: 5,
    experiences: ["Enjoyable", "Funny"],
    comment: "This is my demo review. Testing delete!",
    date: "06/12/2026"
    }
];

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

// Use sample reviews in demo mode
var reviews = reviewIsDemo ? [...demoReviews] : getSavedReviews();

// Current movie displayed on booking page
var currentReviewMovie = "";

// Get current logged-in user
function getReviewUser() {

    // Demo user
    if (reviewDemoMode === "user") {
        return { username: "drjavid" };
    }

    // Demo guest
    if (reviewDemoMode === "guest") {
        return {};
    }

    // Real user
    return getData("currentUser") || {};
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
if (movieSelect && stars && postBtn && reviewText && message) {

    // Populate movie selection
    function fillReviewMovies() {

        movieSelect.innerHTML =
            '<option value="">Select a movie</option>';

        // Guests cannot review movies
        if (!reviewUserLoggedIn()) {
            movieSelect.innerHTML =
                '<option value="">Please log in to review</option>';
            return;
        }

        const addedMovies = [];

        for (const order of myOrders) {

            // Only display movies already watched
            if (isPast(order) && !addedMovies.includes(order.movie)) {

                const option = document.createElement("option");

                option.value = order.movie;
                option.textContent = order.movie;

                movieSelect.appendChild(option);

                addedMovies.push(order.movie);
            }
        }

        if (addedMovies.length === 0) {
            movieSelect.innerHTML =
                '<option value="">No watched movies yet</option>';
        }
    }

    fillReviewMovies();


    // Create 5 stars
    stars.innerHTML = "";

    for (let i = 1; i <= 5; i++) {

        const star = document.createElement("span");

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

        const allStars = stars.querySelectorAll(".star");

        allStars.forEach(function(star) {

            const rating = Number(star.dataset.rating);

            star.classList.toggle("active", rating <= selectedRating);
        });
    }


    // Select experience chips
    chips.forEach(function(chip) {

        chip.addEventListener("click", function() {

            chip.classList.toggle("selected");

            const experience = chip.textContent.trim();

            if (selectedChips.includes(experience)) {

                selectedChips = selectedChips.filter(function(item) {
                    return item !== experience;
                });

            }
            else {

                selectedChips.push(experience);
            }
        });
    });


    // Display error or success message
    function showReviewMessage(text, type) {

        message.textContent = text;
        message.className = type;
    }


    // Post review
    postBtn.addEventListener("click", function() {

        const movie = movieSelect.value;
        const review = reviewText.value.trim();

        const currentUser = getReviewUser();

        // Check login
        if (!currentUser.username) {

            showReviewMessage(
                "Please log in to post a review.",
                "error"
            );

            return;
        }

        // Check movie selection
        if (movie === "") {

            showReviewMessage(
                "Please select a movie you have watched.",
                "error"
            );

            return;
        }

        // Check rating
        if (selectedRating === 0) {

            showReviewMessage(
                "Please select a star rating.",
                "error"
            );

            return;
        }

        // Check review text
        if (review === "") {

            showReviewMessage(
                "Please write a few words about the movie.",
                "error"
            );

            return;
        }

        // Check whether user has watched the movie
        const hasWatched = myOrders.some(function(order) {

            return order.movie === movie && isPast(order);
        });

        if (!hasWatched) {

            showReviewMessage(
                "You can only review movies you have watched.",
                "error"
            );

            return;
        }

        // Check duplicate review
        const alreadyReviewed = reviews.some(function(r) {

            return r.username === currentUser.username &&
                   r.movie === movie;
        });

        if (alreadyReviewed) {

            showReviewMessage(
                "You have already reviewed this movie.",
                "error"
            );

            return;
        }

        // Create new review
        const newReview = {

            username: currentUser.username,

            movie: movie,

            rating: selectedRating,

            experiences: [...selectedChips],

            comment: review,

            date: new Date().toLocaleDateString("en-GB")
        };


        // Save review
        reviews.push(newReview);

        // Only save real reviews
        if (!reviewIsDemo) {
            localStorage.setItem(
                "reviews",
                JSON.stringify(reviews)
            );
        }


        // Reset form
        selectedRating = 0;
        selectedChips = [];

        updateStars();

        chips.forEach(function(chip) {
            chip.classList.remove("selected");
        });

        reviewText.value = "";
        movieSelect.selectedIndex = 0;


        // Display success message
        showReviewMessage(
            "Your review has been posted successfully!",
            "success"
        );


        // Update review displays
        displayAllReviews();

        if (currentReviewMovie !== "") {
            displayMovieReviews(currentReviewMovie);
        }

    });
}

// Get avatar colour based on username
function getAvatarColor(username) {

    const colors = {
        alex: "#684078",
        sarah: "#C34D65",
        james: "#347C86",
        mia: "#B47A35",
        drjavid: "#456A9B"
    };

    return colors[username.toLowerCase()] || "#65758B";
}

/* =====================================
   2. CREATE REVIEW CARD
===================================== */

function createReviewCard(review, index) {

    const card = document.createElement("div");
    card.classList.add("review-card");

    // Make review card clickable
    card.style.cursor = "pointer";

    card.addEventListener("click", function() {

        const movieName = encodeURIComponent(review.movie);

        window.location.href =
            "booking.html?movie=" + movieName;

    });

    // Username section
    const userInfo = document.createElement("div");
    userInfo.classList.add("review-user");

    /// User avatar
    const avatar = document.createElement("div");
    avatar.classList.add("review-avatar");

    avatar.textContent = review.username
        ? review.username.charAt(0).toUpperCase()
        : "?";

    // Set avatar colour based on username
    avatar.style.backgroundColor = getAvatarColor(review.username);

    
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

        deleteBtn.textContent = "🗑 Delete";
        deleteBtn.classList.add("delete-review");

        deleteBtn.addEventListener("click", function(event) {

             event.stopPropagation();

            if (confirm("Are you sure you want to delete this review?")) {

                reviews.splice(index, 1);

                if (!reviewIsDemo) {
                    localStorage.setItem(
                        "reviews",
                        JSON.stringify(reviews)
                    );
                }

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

        const card = createReviewCard(review, originalIndex);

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
console.log("Demo mode:", reviewDemoMode);
console.log("Is demo:", reviewIsDemo);
console.log("Reviews:", reviews);
console.log("Review container:", document.getElementById("review-list"));

displayAllReviews();

const reviewContainer = document.getElementById("review-list");

if (reviewContainer) {
    console.log(
        "Reviews displayed:",
        reviewContainer.children.length
    );
}

// Update reviews when localStorage changes
window.addEventListener("storage", function(event) {

    // Only update real reviews
    if (!reviewIsDemo && event.key === "reviews") {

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
