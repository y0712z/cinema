// 1. Review data and helpers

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

// 2. Sample reviews for display only

const sampleReviews = [

    {
        username: "Joshua",
        movie: "Mission: Impossible-Dead Reckoning",
        rating: 4,
        experiences: ["Great visuals", "Powerful sound"],
        comment: "i love tom cruise🥰🥰🥰",
        date: "03/11/2026"
    },

    {
        username: "Peter",
        movie: "Spider-Man: Brand New Day",
        rating: 5,
        experiences: ["Great visuals", "Emotional", "Rewatchable"],
        comment: "It's sooooo nice to see Peter facing life on his own after everything that happened. Tom Holland did a great job showing a more mature and emotional side of Spider-Man. 😭😭",
        date: "03/11/2026"
    },

    {
        username: "Emily",
        movie: "Mikael: Pemburu Dua Alam",
        rating: 4,
        experiences: ["Great visuals", "Powerful sound"],
        comment: "Honestly, quite an entertaining movie! The mix of action, horror and comedy makes it fun to watch. Some parts could be better, but overall, it's a fun local movie worth giving a try!",
        date: "05/11/2026"
    },

    {
        username: "Michael",
        movie: "Moana 2",
        rating: 4,
        experiences: ["Fun", "Family-friendly"],
        comment: "Really enjoyed watching this with my family!😁",
        date: "08/11/2026"
    },

    {
        username: "rphlohchuantuck",
        movie: "The Shadow's Edge",
        rating: 4,
        experiences: ["Rewatchable", "Powerful sound"],
        comment: "Such a tragic piece! The plot is tight and twisted, absolute masterpiece.",
        date: "08/11/2026"
    },

    {
        username: "muzotime_UZBEK",
        movie: "The Shadow's Edge",
        rating: 5,
        experiences: ["Impressive", "Powerful sound"],
        comment: "Chan's Still Got It!!! Tbh, I wasn't expecting much from another Jackie Chan movie with him at 71, but 'The Shadow's Edge' genuinely surprised me.",
        date: "08/11/2026"
    },
    
    {
        username: "noonaella",
        movie: "The Shadow's Edge",
        rating: 5,
        experiences: ["Emotional", "Great visuals", "Impressive"],
        comment: "Everything was perfect, every detail of the scene, the storyline, and the tensions were truly palpable. Their fighting scenes incredibly amazing. And I can feel the emotion. Especially the sad scenes, really touched my heart, made me cry along, for real. Big applause to all the casts and crews 👏 Great Job 👍💯",
        date: "10/11/2026"
    },
    
    {
        username: "TheFilmCasual",
        movie: "The Shadow's Edge",
        rating: 4,
        experiences: ["Great visuals"],
        comment: "Jackie Chan Returns!!!! I really like the cinematography here. The long shots and sky shots enhanced the film. The quick pace of the cuts was good as well. 👍👍👍",
        date: "09/11/2026"
    },
    
    {
        username: "Rey-11",
        movie: "Inside Out 2",
        rating: 1,
        experiences: ["Disappointing"],
        comment: "Basically boring, pointless, and much less fun. The changes in voice actors were jarring, and the additions were messy and for the most part useless.",
        date: "10/11/2026"
    },
    
    {
        username: "Mycinephile",
        movie: "Inside Out 2",
        rating: 4,
        experiences: ["Emotional", "Family-friendly"],
        comment: "Good job Pixar! Even though the conflict shown is not as complex as the first film, but it still made my tears almost slide through my eyes.",
        date: "12/11/2026"
    },

    {
        username: "lsteff-58386",
        movie: "Inside Out 2",
        rating: 3,
        experiences: ["Great animation"],
        comment: "Not a bad film, the animation was still great, same with the voice acting, it just lacked the extra magic of the first and didn't quite evoke the same feelings.",
        date: "12/11/2026"
    },

    
    {
        username: "uemail-44080",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Emotional"],
        comment: "This movie has highlighted what I have been going through for the past year and showing how wrong it was to shut the grief out. Emotions are meant to be felt. Life is overwhelming BUT Life is meant to be lived.",
        date: "13/11/2026"
    },

    
    {
        username: "miggykabigting-91620",
        movie: "Inside Out 2",
        rating: 5,
        experiences: ["Emotional", "Fantastic"],
        comment: "It is ABSOLUTELY FANTASTIC and INSTANT CLASSIC Pixar masterpiece ever. An emotional rollercoaster from beginning til the end.",
        date: "17/11/2026"
    }
];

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

// 3. Create review card
function createReviewCard(review, index, clickable = true) {

    const card = document.createElement("div");
    card.classList.add("review-card");

    // Go to the booking page when the card is clicked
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

    // Show a delete button only on the user's own reviews
    const currentUser = getReviewUser();

    if (currentUser.username &&
        review.username === currentUser.username &&
        reviews.includes(review)) {

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "🗑";
        deleteBtn.classList.add("delete-review");

        deleteBtn.addEventListener("click", function (event) {

            // Do not open the booking page when deleting
            event.stopPropagation();

            if (confirm("Are you sure you want to delete this review?")) {

                // Remove the review and save the new list
                reviews.splice(index, 1);

                localStorage.setItem(
                    "reviews",
                    JSON.stringify(reviews)
                );

                // Refresh the review lists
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

// 4. Update rating summary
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

    filteredReviews.forEach(function (review) {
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

    // Calculate rating breakdown (5 stars down to 1 star)
    breakdownElement.innerHTML = "";

    for (let rating = 5; rating >= 1; rating--) {

        const count = filteredReviews.filter(function (review) {
            return Number(review.rating) === rating;
        }).length;

        const percentage = (count / total) * 100;

        // One row for each rating
        const row = document.createElement("div");
        row.classList.add("rating-row");

        const label = document.createElement("span");
        label.textContent = rating + " ★";

        // Bar that fills up to the percentage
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

// Get average rating for a movie
function getMovieRating(movieName) {

    const allReviews = [...reviews, ...sampleReviews];

    const filteredReviews = allReviews.filter(function (review) {
        return review.movie === movieName;
    });

    if (filteredReviews.length === 0) {
        return "0.0";
    }

    let totalRating = 0;

    filteredReviews.forEach(function (review) {
        totalRating += Number(review.rating);
    });

    return (totalRating / filteredReviews.length).toFixed(1);
}

// 5. Booking page - specific movie
function displayMovieReviews(movieName) {

    const reviewList = document.getElementById("movie-reviews");

    if (!reviewList) {
        return;
    }

    currentReviewMovie = movieName;

    reviewList.innerHTML = "";

    // Get reviews for selected movie
    const allReviews = [...reviews, ...sampleReviews];

    const filteredReviews = allReviews.filter(function (review) {
        return review.movie === movieName;
    });

    // Sort reviews from latest date to oldest date
    const sortedReviews = filteredReviews.sort(function (a, b) {

        const dateA = new Date(a.date.split("/").reverse().join("-"));
        const dateB = new Date(b.date.split("/").reverse().join("-"));

    return dateB - dateA;
    });

    // Update rating summary
    updateRatingSummary(filteredReviews);

    // Display review cards (not clickable, user is already on the booking page)
    filteredReviews.forEach(function (review) {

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

// 6. Homepage - all reviews
function displayAllReviews() {

    const reviewList = document.getElementById("review-list");

    if (!reviewList) {
        return;
    }

    reviewList.innerHTML = "";

    // Sort reviews from latest date to oldest date
    const allReviews = [...reviews, ...sampleReviews];

    const sortedReviews = allReviews.sort(function (a, b) {

        const dateA = new Date(a.date.split("/").reverse().join("-"));
        const dateB = new Date(b.date.split("/").reverse().join("-"));

        return dateB - dateA;
    });

    // Display review cards
    sortedReviews.forEach(function (review) {

        const originalIndex = reviews.indexOf(review);

        const card = createReviewCard(review, originalIndex);

        reviewList.appendChild(card);
    });

    // Display message if there are no reviews
    if (sortedReviews.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No customer reviews yet.";

        reviewList.appendChild(emptyMessage);
    }
}

// 7. Initialise reviews

// Display reviews on the homepage
displayAllReviews();

const reviewContainer = document.getElementById("review-list");

// Update reviews when localStorage changes
window.addEventListener("storage", function (event) {

    if (event.key === "reviews") {

        reviews = getSavedReviews().map(standardiseReview);

        displayAllReviews();

        if (currentReviewMovie !== "") {
            displayMovieReviews(currentReviewMovie);
        }
    }
});

// 8. Homepage review scroll buttons

const reviewWrapper = document.getElementById("review-scroll");

if (reviewWrapper) {

    const reviewList = reviewWrapper.querySelector(".horizontal-scroll");
    const prevBtn = reviewWrapper.querySelector(".scroll-btn.prev");
    const nextBtn = reviewWrapper.querySelector(".scroll-btn.next");

    // Scroll left
    prevBtn.addEventListener("click", function () {

        reviewList.scrollBy({
            left: -365,
            behavior: "smooth"
        });

    });

    // Scroll right
    nextBtn.addEventListener("click", function () {

        reviewList.scrollBy({
            left: 365,
            behavior: "smooth"
        });

    });
}


