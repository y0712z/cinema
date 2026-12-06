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

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "home.html";
}
