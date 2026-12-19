var EMAIL = "wernjinnn@gmail.com";

/*light / dark button*/
var page = document.documentElement;
var theme_button = document.getElementById("theme-button");

theme_button.addEventListener("click", function() {
    /*look at current theme then swtich to the other one*/
    if (page.getAttribute("data-theme") === "dark") {
        page.setAttribute("data-theme", "light");
        theme_button.textContent = "Dark mode";
        theme_button.setAttribute("aria-label", "Switch to dark mode");
    }

    else {
        page.setAttribute("data-theme", "dark");
        theme_button.textContent = "Light mode";
        theme_button.setAttribute("aria-label", "Switch to light mode");
    }
});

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

