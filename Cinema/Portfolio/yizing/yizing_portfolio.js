// Cineverse portfolio: small, readable interactions.

// ----- 1. Dark / light theme (remembered between visits) -----
var root = document.documentElement;
var theme_button = document.getElementById("theme_toggle");

function set_theme(name) {
    root.setAttribute("data-theme", name);
    theme_button.textContent = name === "dark" ? "Light mode" : "Dark mode";
    theme_button.setAttribute("aria-label", name === "dark" ? "Switch to light mode" : "Switch to dark mode");
    try { localStorage.setItem("portfolio_theme", name); } catch (e) {}
}

var saved_theme = null;
try { saved_theme = localStorage.getItem("portfolio_theme"); } catch (e) {}
if (saved_theme) { set_theme(saved_theme); }

theme_button.addEventListener("click", function () {
    set_theme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ----- 2. Sections fade in when scrolled into view -----
var reveal_items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    var reveal_observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("in_view");
                reveal_observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    reveal_items.forEach(function (item) { reveal_observer.observe(item); });
} else {
    reveal_items.forEach(function (item) { item.classList.add("in_view"); });
}

// ----- 3. Highlight the nav link of the section you are reading -----
var nav_links = document.querySelectorAll(".nav a");
var sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                nav_links.forEach(function (link) {
                    var active = link.getAttribute("href") === "#" + entry.target.id;
                    if (active) { link.setAttribute("aria-current", "true"); }
                    else { link.removeAttribute("aria-current"); }
                });
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (section) { spy.observe(section); });
}

// ----- 4. Count the hero numbers up from zero -----
document.querySelectorAll(".count").forEach(function (el) {
    var target = Number(el.getAttribute("data-target"));
    var start = null;
    function step(time) {
        if (start === null) { start = time; }
        var progress = Math.min((time - start) / 1400, 1);
        el.textContent = Math.round(target * progress);
        if (progress < 1) { requestAnimationFrame(step); }
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = target; }
    else { requestAnimationFrame(step); }
});

// ----- 5. Filter the project cards -----
var filter_buttons = document.querySelectorAll(".chip");
var project_cards = document.querySelectorAll(".project");

filter_buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");
        filter_buttons.forEach(function (b) {
            b.classList.toggle("is_active", b === button);
            b.setAttribute("aria-pressed", b === button ? "true" : "false");
        });
        project_cards.forEach(function (card) {
            var show = filter === "all" || card.getAttribute("data-cat").split(" ").indexOf(filter) !== -1;
            card.hidden = !show;
        });
    });
});

// ----- 6. Projector light follows the mouse in the hero -----
var hero = document.getElementById("hero");
hero.addEventListener("mousemove", function (event) {
    var box = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", (event.clientX - box.left) + "px");
    hero.style.setProperty("--my", (event.clientY - box.top) + "px");
});

// ----- 7. Copy the email address -----
var copy_button = document.getElementById("copy_email");
var copy_note = document.getElementById("copy_note");
copy_button.addEventListener("click", function () {
    var email = "aisyah.rahman@example.com";
    if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function () {
            copy_note.textContent = "Copied " + email;
        }, function () {
            copy_note.textContent = "Copy failed. The address is " + email;
        });
    } else {
        copy_note.textContent = "Please copy it by hand: " + email;
    }
});

// ----- 8. Language tickets: switch the subtitles on and off -----
document.querySelectorAll(".subtitle_btn").forEach(function (button) {
    var subtitle = button.parentElement.querySelector(".subtitle");
    var original_lang = subtitle.getAttribute("lang");
    button.addEventListener("click", function () {
        var on = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", on ? "true" : "false");
        subtitle.textContent = subtitle.getAttribute(on ? "data-alt" : "data-original");
        subtitle.setAttribute("lang", on ? subtitle.getAttribute("data-alt-lang") : original_lang);
        subtitle.classList.toggle("is_english", on);
    });
});

// ----- 9. Film-reel progress bar at the top of the page -----
var reel = document.getElementById("reel_progress");
function update_reel() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    reel.style.setProperty("--scroll", max > 0 ? Math.min(window.scrollY / max, 1) : 0);
}
window.addEventListener("scroll", update_reel, { passive: true });
window.addEventListener("resize", update_reel);
update_reel();

// ----- 10. Contact form: check the fields, then open the visitor's email app -----
var contact_form = document.getElementById("contact_form");
var form_note = document.getElementById("form_note");

contact_form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = contact_form.elements.name;
    var email = contact_form.elements.email;
    var message = contact_form.elements.message;
    var first_bad = null;

    [name, email, message].forEach(function (field) {
        var ok = field.value.trim() !== "" && (field !== email || /^\S+@\S+\.\S+$/.test(field.value.trim()));
        field.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok && !first_bad) { first_bad = field; }
    });

    if (first_bad) {
        form_note.className = "form_note is_error";
        form_note.textContent = "Please fill in your name, a valid email and a message.";
        first_bad.focus();
        return;
    }

    var phone = contact_form.elements.phone.value.trim();
    var subject = contact_form.elements.subject.value.trim() || "Message from my portfolio";
    var body = message.value.trim() + "\n\n" + "From: " + name.value.trim() + "\n" +
        "Email: " + email.value.trim() +
        (phone ? "\nPhone: " + contact_form.elements.code.value + " " + phone : "");

    form_note.className = "form_note";
    form_note.textContent = "Opening your email app. Press send there to finish.";
    window.location.href = "mailto:kyzing.0712@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

// ----- 11. Experience and leadership (fill in the list below) -----
// Add only things that are worth showing. The block stays hidden while the list is empty.
// "dates" and "tags" are optional.
// group: "Experience" or "Leadership and activities"
// Example entry:
// { group: "Experience", role: "Web Intern", org: "Company name", dates: "Jun 2026 - Aug 2026",
//   points: ["One short result with a number if you have it."] }
var experience_items = [
    {
        group: "Experience",
        role: "Tea Barista (Part-time)",
        org: "KOI Th\u00E9 Malaysia, Setia Alam",
        dates: "Feb 2025 \u2013 May 2025",
        points: [
            "Prepared and served tea-based beverages according to KOI Th\u00E9 quality standards.",
            "Assisted customers with drink selections and provided excellent customer service."
        ],
        tags: ["Time management", "Problem solving"]
    },
    {
        group: "Leadership and activities",
        role: "Assistant Secretary & Photographer",
        org: "St. John Ambulance of Malaysia \u2013 Division Cadet Course 2024",
        dates: "May 2024",
        points: [
            "Assisted the secretary in preparing meeting minutes and maintaining records."
        ],
        tags: ["Time management", "Communication"]
    },
    {
        group: "Leadership and activities",
        role: "Community Service Volunteer, Old Folks\u2019 Home Visit",
        org: "Shan Xing Senior Citizens Welfare Organization",
        dates: "",
        points: [
            "Assisted in cleaning and maintaining the living environment of elderly residents."
        ],
        tags: []
    }
];

(function () {
    var wrap = document.getElementById("exp_groups");
    if (!experience_items.length) { return; }
    var order = ["Experience", "Leadership and activities"];
    order.forEach(function (group) {
        var items = experience_items.filter(function (item) { return item.group === group; });
        if (!items.length) { return; }
        var col = document.createElement("div");
        var heading = document.createElement("h3");
        heading.className = "exp_heading";
        heading.textContent = group;
        col.appendChild(heading);
        items.forEach(function (item) {
            var card = document.createElement("article");
            card.className = "exp_item";
            var title = document.createElement("h4");
            title.textContent = item.role;
            var meta = document.createElement("p");
            meta.className = "exp_meta";
            meta.textContent = item.dates ? item.org + " \u00B7 " + item.dates : item.org;
            card.appendChild(title);
            card.appendChild(meta);
            if (item.points && item.points.length) {
                var list = document.createElement("ul");
                item.points.forEach(function (text) {
                    var li = document.createElement("li");
                    li.textContent = text;
                    list.appendChild(li);
                });
                card.appendChild(list);
            }
            if (item.tags && item.tags.length) {
                var tag_list = document.createElement("ul");
                tag_list.className = "tags";
                item.tags.forEach(function (text) {
                    var tag = document.createElement("li");
                    tag.textContent = text;
                    tag_list.appendChild(tag);
                });
                card.appendChild(tag_list);
            }
            col.appendChild(card);
        });
        wrap.appendChild(col);
    });
    wrap.hidden = false;
})();
