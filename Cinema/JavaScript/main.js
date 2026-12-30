// 1. Open and close sidebar menu
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");

        // Update the accessibility status of the menu button
        menuToggle.setAttribute(
            "aria-expanded",
            sidebar.classList.contains("open")
        );
    });
}

// 2. Switch between dark and light mode
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {

            // Switch to the opposite theme
            const next = document.documentElement.dataset.theme == "light"
                ? "dark"
                : "light";

            document.documentElement.dataset.theme = next;

            // Save the selected theme
            localStorage.setItem("theme", next);
        });
    });
});

// Load previously selected theme
if (localStorage.getItem("theme")) {
    document.documentElement.dataset.theme =
        localStorage.getItem("theme");
}

// Listen for theme changes from other pages
window.addEventListener("storage", function (event) {
    if (event.key === "theme") {
        document.documentElement.dataset.theme = event.newValue;
    }
});

// 3. Display custom popup box
function showPopup(title, message, icon, iconClass = "", movie_name = "") {
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupMessage").textContent = message;

    var popupIcon = document.getElementById("popupIcon");

    // Update the popup icon and its styling
    popupIcon.src = icon;
    popupIcon.className = iconClass;

    document.getElementById("movie_popup").textContent = movie_name;

    // Display the popup
    document.getElementById("customPopup").style.display = "flex";
}


// Close custom popup box
function closePopup() {
    var popup = document.getElementById("customPopup");

    if (popup) {
        popup.style.display = "none";
    }

    // Redirect to homepage only when the user is on the signup page
    if (window.location.pathname.includes("signup.html")) {
        window.location.href = "home.html";
    }
}


// 4. Horizontal scroll buttons (left and right)
document.addEventListener("DOMContentLoaded", function () {

    function setupHorizontalScroll() {

        var sections = document.querySelectorAll(".section");

        sections.forEach(function (section) {

            var container = section.querySelector(".horizontal-scroll");
            var next = section.querySelector(".next");
            var prev = section.querySelector(".prev");

            // Skip sections without a scroll container or buttons
            if (!container || !next || !prev) return;

            // Scroll to the right
            next.onclick = function () {
                container.scrollBy({
                    left: 300,
                    behavior: "smooth"
                });
            };

            // Scroll to the left
            prev.onclick = function () {
                container.scrollBy({
                    left: -300,
                    behavior: "smooth"
                });
            };

        });
    }

    // Set up horizontal scrolling for all sections
    setupHorizontalScroll();
});


// 5. Change signup icon to profile icon
function updateAccountButton() {
    var accountLink = document.getElementById("accountLink");
    var currentUser = localStorage.getItem("currentUser");

    if (accountLink && currentUser) {

        // Replace signup icon with profile icon
        accountLink.innerHTML = '<img src = "../Images/Logo and Icon/signup_icon.png" alt="Profile">';

        // Redirect to My Orders page
        accountLink.href = "myorders.html";
        accountLink.classList.add("profile-icon");
    }
}

// Update account button when the page loads
updateAccountButton();


// 6. Read and save JSON data
function readJSON(key, fallback) {
    try {
        const text = localStorage.getItem(key);

        // Return fallback value if no data is found
        if (text === null) {
            return fallback;
        }

        return JSON.parse(text);
    }
    catch (error) {
        // Return fallback value if JSON data is invalid
        return fallback;
    }
}


// Save data into localStorage in JSON format
function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


// 7. Get element by ID
function $(id) {
    return document.getElementById(id);
}


// 8. Generate a consistent profile colour based on username
function getProfileColor(username) {
    let hash = 0;

    // Generate a numeric hash from the username
    for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Convert the hash into a colour hue
    const hue = Math.abs(hash) % 360;

    return `hsl(${hue}, 65%, 55%)`;
}


// 9. Get user information from localStorage
const users = readJSON("users", []);
const currentUserValue = localStorage.getItem("currentUser");


// Find the currently logged-in user
// Return null if no user is logged in
function findLoggedInUser() {
    if (!currentUserValue) {
        return null;
    }

    let value = currentUserValue;

    try {
        const parsed = JSON.parse(value);

        // Get email or username if currentUser is stored as an object
        if (typeof parsed === "string") {
            value = parsed;
        }
        else if (parsed && (parsed.email || parsed.username)) {
            value = parsed.email || parsed.username;
        }
    }
    catch (error) {
        // Use the original value if it is stored as plain text
    }

    value = String(value).toLowerCase();

    // Find the matching user from the users array
    for (const u of users) {
        if (
            (u.email || "").toLowerCase() === value ||
            (u.username || "").toLowerCase() === value
        ) {
            return u;
        }
    }

    // Return a temporary user object if no matching user is found
    return { username: value, email: value };
}


// Get the current user information
// An empty object is used when no user is logged in
const me = findLoggedInUser() || {};
const isLoggedIn = Boolean(me.username);


// 10. Generate a storage key for each user
function userKey(base) {
    const who = isLoggedIn
        ? String(me.username).toLowerCase()
        : "guest";

    // Separate localStorage data according to the logged-in user
    return base + "_" + who;
}

// 10. Animation

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        } 
        else {
            entry.target.classList.remove("active");
        }

    });

}, {
    threshold: 0.20
});

// Apply animation to all elements with reveal class
document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});