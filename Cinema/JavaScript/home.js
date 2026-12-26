// 1. Homepage slideshow
const slides = document.querySelector('.slides');
const count = slides.children.length;
const dotsBox = document.querySelector('.dots');
let current = 0;


// Create one navigation dot for each slideshow image
for (let i = 0; i < count; i++) {
    const dot = document.createElement('button');

    // Display the corresponding slide when a dot is clicked
    dot.onclick = () => show(i);

    dotsBox.appendChild(dot);
}


// Display the selected slideshow image
function show(i) {
    current = i;

    // Scroll to the selected image
    slides.scrollTo({
        left: slides.clientWidth * i
    });

    // Update the active navigation dot
    dotsBox.querySelectorAll('button').forEach((d, n) =>
        d.classList.toggle('active', n === i)
    );
}


// Automatically change slideshow image every 4 seconds
setInterval(() => show((current + 1) % count), 4000);

// Display the first slideshow image when the page loads
show(0);


// 2. Slideshow image clicks
const slideImages = document.querySelectorAll(".slides img");

for (let i = 0; i < slideImages.length; i++) {

    slideImages[i].onclick = function () {

        // Get the link information from the selected image
        const linkParam = this.dataset.link;
        const params = new URLSearchParams(linkParam);

        // Redirect to booking page if a movie is selected
        if (params.has("movie")) {

            window.location.href =
                "booking.html?movie=" + params.get("movie");

        }

        // Redirect to movies page if the food promotion slide is selected (need to book tickets frist)
        else if (params.has("page")) {

            window.location.href =
                "movies.html?";

        }

        // Redirect to movies page if a hall is selected
        else if (params.has("hall")) {

            window.location.href =
                "movies.html?hall=" + params.get("hall");

        }

    };

}


// 3. Email subscription
document.getElementById("subscribe").onclick = function () {
    var email = document.getElementById("email").value;

    // Check whether the email contains "@" and "."
    if (!email.includes("@") || !email.includes(".")) {

        // Display warning popup for invalid email
        showPopup(
            "Invalid Email!",
            "Please enter a valid email.",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

    } else {

        // Display success popup for successful subscription
        showPopup(
            "Subscription Sucessful!",
            "Thanks for subscribing!",
            "../Images/Logo and Icon/success_icon.svg",
            "success"
        );

        // Clear the email input after successful subscription
        document.getElementById("email").value = "";
    }
};

// Press Enter in email subscription input
document.getElementById("email").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("subscribe").click();
    }
});
