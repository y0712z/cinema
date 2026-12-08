// open and close sidebar menu //
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

if (menuToggle && sidebar) {
menuToggle.addEventListener("click", function(){
    sidebar.classList.toggle("open");
        
    menuToggle.setAttribute(
        "aria-expanded",
        sidebar.classList.contains("open")
    );
});
}

// switch the theme between dark and light mode
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = document.documentElement.dataset.theme == "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  });
});

//checks if user selected light mode, if yes, keeps it for the other pages too
if (localStorage.getItem("theme") == "light") {
    document.documentElement.setAttribute("data-theme", "light");
}

// popup box
function showPopup(title, message, icon, iconClass="", movie_name="") {
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupMessage").textContent = message;
    var popupIcon = document.getElementById("popupIcon");
    
    popupIcon.src = icon;
    popupIcon.className = iconClass;

    document.getElementById("movie_popup").textContent = movie_name;
    document.getElementById("customPopup").style.display = "flex";
}

function closePopup() {
    var popup = document.getElementById("customPopup");

    if (popup) {
        popup.style.display = "none";
    }

        // Redirect only when the user is on the signup page
    if (window.location.pathname.includes("signup.html")) {
        window.location.href = "home.html";
    }
}

// horizontal scroll button (left and right)
document.addEventListener("DOMContentLoaded", function() {
function setupHorizontalScroll() {

    var sections = document.querySelectorAll(".section");

    sections.forEach(function(section) {

        var container = section.querySelector(".horizontal-scroll");
        var next = section.querySelector(".next");
        var prev = section.querySelector(".prev");

        if (!container || !next || !prev) return;

        next.onclick = function() {
            container.scrollBy({
                left: 300,
                behavior: "smooth"
            });
        };

        prev.onclick = function() {
            container.scrollBy({
                left: -300,
                behavior: "smooth"
            });
        };

    });
}

setupHorizontalScroll();
});

// Sign up icon change to profile icon
function updateAccountButton() {
    var accountLink = document.getElementById("accountLink");
    var currentUser = localStorage.getItem("currentUser");

    if (accountLink && currentUser) {
        accountLink.innerHTML = '<img src = "../Images/Logo and Icon/signup_icon.png" alt="Profile">';
        accountLink.href = "myorders.html";
        accountLink.classList.add("profile-icon");
    }
}

updateAccountButton();

function readJSON(key, fallback) {
    try {
        const text = localStorage.getItem(key);
        if (text === null) {
            return fallback;
        }
        return JSON.parse(text);
    }
    catch (error) {
        return fallback;
    }
}

function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function $(id) {
    return document.getElementById(id);
}

// Generate a consistent colour based on username
function getProfileColor(username) {
    let hash = 0;

    for (let i = 0; i < username.length; i++) {
        hash = username.charCodeAt(i) + ((hash << 5) - hash);
    }

    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 65%, 55%)`;
}

const users = readJSON("users", []);
const currentUserValue = localStorage.getItem("currentUser");

// Find who is logged in (null = guest)
function findLoggedInUser() {
    if (!currentUserValue) {
        return null;
    }

    let value = currentUserValue;

    try {
        const parsed = JSON.parse(value);
        if (typeof parsed === "string") {
            value = parsed;
        }
        else if (parsed && (parsed.email || parsed.username)) {
            value = parsed.email || parsed.username;
        }
    }
    catch (error) {
        // plain text, as expected
    }

    value = String(value).toLowerCase();

    for (const u of users) {
        if ((u.email || "").toLowerCase() === value ||
            (u.username || "").toLowerCase() === value) {
            return u;
        }
    }
    return { username: value, email: value };
}

const me = findLoggedInUser() || {};
const isLoggedIn = Boolean(me.username);

//makes a storage key that belongs to the current user (or "guest")
function userKey(base) {
    const who = isLoggedIn ? String(me.username).toLowerCase() : "guest";
    return base + "_" + who;
}
