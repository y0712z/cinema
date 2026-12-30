var EMAIL = "wernjinnn@gmail.com";

/*light / dark button, shared with the cinema website*/
var THEME_KEY = "theme";   /* must match the name the cinema site uses */

var page = document.documentElement;
var theme_button = document.getElementById("theme-button");

function applyTheme(theme) {
    var next = theme === "light" ? "dark" : "light";
    page.setAttribute("data-theme", theme);
    theme_button.textContent = next === "light" ? "Light mode" : "Dark mode";
    theme_button.setAttribute("aria-label", "Switch to " + next + " mode");
}

function loadTheme() {
    applyTheme(localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark");
}

theme_button.addEventListener("click", function() {
    var theme = page.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, theme);
    applyTheme(theme);
});

loadTheme();
window.addEventListener("pageshow", loadTheme);   /* when you press Back */
window.addEventListener("storage", loadTheme);    /* changed in another tab */

/*skill buttons*/
var skill_buttons = document.querySelectorAll(".skill-button");

skill_buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        /*go through every button*/
        skill_buttons.forEach(function (other) {
            var card = document.getElementById(other.getAttribute("aria-controls"));

            if (other === button) {
                other.setAttribute("aria-selected", "true");
                card.hidden = false;
            }

            else {
                other.setAttribute("aria-selected", "false");
                card.hidden = true;
            }
        });
    });
});

/*experience slideshow*/
var slides = document.querySelectorAll(".slide");
var slide_count = document.getElementById("slide-count");
var current_slide = 0;

function showSlide(number) {
    current_slide = (number + slides.length) % slides.length;

    slides.forEach(function(slide, index) {
        slide.hidden = index !== current_slide;
    });

    slide_count.textContent = (current_slide + 1) + " / " + slides.length;
}

document.getElementById("slide-prev").addEventListener("click", function() {
    showSlide(current_slide - 1);
    restartTimer();
});

document.getElementById("slide-next").addEventListener("click", function() {
    showSlide(current_slide + 1);
    restartTimer();
});

var timer = null;
var less_motion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function restartTimer() {
    clearInterval(timer);

    if (!less_motion) {
        timer = setInterval(function() {
            showSlide(current_slide + 1);
        }, 4000);
    }
}

restartTimer();

/* document filter buttons */
var filters = document.querySelectorAll(".doc-filters button");
filters.forEach(function(button) {
    button.addEventListener("click", function() {
        var type = button.getAttribute("data-filter");
        filters.forEach(function(other) {
            other.setAttribute("aria-pressed", other === button);
        });
        document.querySelectorAll(".doc").forEach(function(doc) {
            doc.hidden = type !== "all" && doc.getAttribute("data-type") !== type;
        });
    });
});

/*copy email button */
document.getElementById("copy-button").addEventListener("click", function() {
    var message = document.getElementById("copy-message");

    navigator.clipboard.writeText(EMAIL).then(
        function() {
            message.textContent = "Copied " + EMAIL; 
        },

        function() {
            message.textContent = "Copy failed. The address is " + EMAIL;
        }
    );
});

/*message form */
var form = document.getElementById("contact-form");
var form_message = document.getElementById("form-message-note");

form.addEventListener("submit", function(event) {
    /*stop the browwer normal form behaviour */
    event.preventDefault();

    var name = form.elements.name;
    var email = form.elements.email;
    var message = form.elements.message;

    /*a box is valid when it is not empty */
    var name_ok = name.value.trim() !== "";
    var email_ok = /^\S+@\S+\.\S+$/.test(email.value.trim());
    var message_ok = message.value.trim() !== "";

    /* css box turns red when invalid*/
    name.setAttribute("aria-invalid", !name_ok);
    email.setAttribute("aria-invalid", !email_ok);
    message.setAttribute("aria-invalid", !message_ok);

    if (!name_ok || !email_ok || !message_ok) {
        form_message.className = "message error";
        form_message.textContent = "Please fill in your name, a valid email and a message.";
        return;
    }

    /*write the email */
    var phone = form.elements.phone.value.trim();
    var subject = "Message from my portfolio";
    var body = message.value.trim() + "\n\nFrom: " + name.value.trim() + "\nEmail: " + email.value.trim();

    if (phone !== "") {
        body = body + "\nPhone: " + form.elements.code.value + " " + phone;
    }

    form_message.className = "message";
    form_message.textContent = "Opening your email app. Press send there to finish.";

    /*mailito: opens the email app */
    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

});

/* reveal boxes on scroll */
var reveal_items = document.querySelectorAll(
    ".section h2, .intro, .bio, .facts, .journey > li, .skills-grid, .project, " +
    ".bubble, .awards li, .experience-text, .slideshow, .doc, .contact-info, .contact-form"
);

if (!less_motion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function(entries) {
        var order = 0;

        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                /* boxes that arrive together appear one after another */
                entry.target.style.animationDelay = (order * 0.1) + "s";
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
                order++;
            }
        });
    }, { threshold: 0.15 });

    reveal_items.forEach(function(item) {
        item.classList.add("reveal");
        observer.observe(item);
    });
}