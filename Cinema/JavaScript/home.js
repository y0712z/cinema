const slides = document.querySelector('.slides');
const count = slides.children.length;
const dotsBox = document.querySelector('.dots');
let current = 0;

// one dot per image
for (let i=0; i<count; i++) {
    const dot = document.createElement('button');
    dot.onclick = () => show(i);
    dotsBox.appendChild(dot);
}

function show (i) {
    current = i;
    slides.scrollTo({left: slides.clientWidth * i});
    dotsBox.querySelectorAll('button').forEach((d,n) =>
        d.classList.toggle('active', n === i)
    );
}

// autoplay every 4 seconds
setInterval (() => show ((current + 1) % count), 4000);

show(0);

// Slideshow image clicks
const slideImages = document.querySelectorAll(".slides img");

for (let i = 0; i < slideImages.length; i++) {

    slideImages[i].onclick = function () {

        const linkParam = this.dataset.link;
        const params = new URLSearchParams(linkParam);

        // Movie
        if (params.has("movie")) {

            window.location.href =
                "booking.html?movie=" + params.get("movie");

        }

        // Hall
        else if (params.has("hall")) {

            window.location.href =
                "movies.html?hall=" + params.get("hall");

        }

    };

}

// Email Subscribe
document.getElementById("subscribe").onclick = function () {
    var email = document.getElementById("email").value;

    if (!email.includes("@") || !email.includes(".") ) {
        showPopup(
            "Invalid Email!",
            "Please enter a valid email.",
            "../Images/Logo and Icon/warning_icon.svg",
            "warning"
        );

    } else {
        showPopup(
            "Subscription Sucessful!",
            "Thanks for subscribing!",
            "../Images/Logo and Icon/success_icon.svg",
            "success"
        );
        
        document.getElementById("email").value = "";
    }
};
