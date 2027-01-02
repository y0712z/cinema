/* =========================================================
   KOO YI ZING | INDIVIDUAL PORTFOLIO | SCRIPT

   01. Shared settings and helpers
   02. Theme (dark and light mode)
   03. Navigation and scrolling
   04. Card effects
   05. Hero
   06. Languages
   07. Currently exploring
   08. Featured projects
   09. Experience and leadership
   10. Documents
   11. Contact
   12. Start the page
   ========================================================= */

/* =========================================================
   01. SHARED SETTINGS AND HELPERS
   Page elements and small functions used by other sections.
   ========================================================= */

// Main page elements
var root = document.documentElement;
var main = document.getElementById("main");
var hero = document.getElementById("hero");

// Check whether the visitor prefers reduced animation
var reduce_motion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Helper function to check whether an element exists
function getElement(id) {
    return document.getElementById(id);
}

// Helper function to safely save information in localStorage
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // The page can still work if browser storage is unavailable.
    }
}

// Helper function to safely retrieve information from localStorage
function getFromStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

/* Create an HTML element and optionally add a class and text */
function createElement(tag_name, class_name, text) {
    var element = document.createElement(tag_name);

    if (class_name) {
        element.className = class_name;
    }

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    return element;
}

/* =========================================================
   02. THEME
   Dark mode, light mode and remembering the choice.
   ========================================================= */

var theme_button = getElement("theme_toggle");

/* Apply the selected theme */
function set_theme(theme) {
    root.setAttribute("data-theme", theme);

    // Update the button text and accessible label
    if (theme_button) {
        theme_button.textContent =
            theme === "dark" ? "Light mode" : "Dark mode";

        theme_button.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }

    // Remember the selected theme
    saveToStorage("theme", theme);
}

/* Load the visitor's saved theme */
function initialiseTheme() {
    var saved_theme = getFromStorage("theme");

    if (saved_theme === "dark" || saved_theme === "light") {
        set_theme(saved_theme);
    } else {
        set_theme("dark");
    }
}

/* Switch between dark and light mode */
function setupThemeToggle() {
    if (!theme_button) {
        return;
    }

    theme_button.addEventListener("click", function () {
        root.classList.add("theme_fade");

        var current_theme = root.getAttribute("data-theme");
        var new_theme = current_theme === "dark" ? "light" : "dark";

        set_theme(new_theme);

        window.setTimeout(function () {
            root.classList.remove("theme_fade");
        }, 700);
    });
}

/* Listen for theme changes from other pages */
window.addEventListener("storage", function (event) {
    if (event.key === "theme" &&
        (event.newValue === "dark" || event.newValue === "light")) {
        set_theme(event.newValue);
    }
});

/* =========================================================
   03. NAVIGATION AND SCROLLING
   Section reveal, active link, progress bar and back-to-top.
   ========================================================= */

/* Reveal sections when they enter the viewport */
function setupScrollReveal() {
    var reveal_items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        // Show all sections if IntersectionObserver is unavailable
        reveal_items.forEach(function (item) {
            item.classList.add("in_view");
        });
        return;
    }

    var reveal_observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in_view");
                    reveal_observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    reveal_items.forEach(function (item) {
        reveal_observer.observe(item);
    });
}

/* Highlight the navigation link for the current section */
function setupActiveNavigation() {
    var nav_links = document.querySelectorAll(".nav a");
    var sections = document.querySelectorAll("main section[id]");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    var navigation_observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }

                nav_links.forEach(function (link) {
                    var is_active =
                        link.getAttribute("href") === "#" + entry.target.id;

                    if (is_active) {
                        link.setAttribute("aria-current", "true");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
        navigation_observer.observe(section);
    });
}

/* Update the film-reel progress bar while scrolling */
function setupScrollProgress() {
    var reel = getElement("reel_progress");

    if (!reel) {
        return;
    }

    function update_reel() {
        var maximum_scroll =
            document.documentElement.scrollHeight - window.innerHeight;

        var progress = maximum_scroll > 0
            ? Math.min(window.scrollY / maximum_scroll, 1)
            : 0;

        reel.style.setProperty("--scroll", progress);
    }

    window.addEventListener("scroll", update_reel, { passive: true });
    window.addEventListener("resize", update_reel);

    update_reel();
}

function setupBackToTopButton() {
    // Avoid creating a duplicate button
    if (document.querySelector(".to_top")) {
        return;
    }

    var to_top_button = document.createElement("button");

    to_top_button.className = "to_top";
    to_top_button.type = "button";
    to_top_button.setAttribute("aria-label", "Back to top");

    to_top_button.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">' +
        '<path d="M12 19V5M5 12l7-7 7 7"/>' +
        '</svg>';

    document.body.appendChild(to_top_button);

    var update_waiting = false;

    function updateBackToTop() {
        update_waiting = false;

        var maximum_scroll =
            document.documentElement.scrollHeight - window.innerHeight;

        var progress = maximum_scroll > 0
            ? Math.min(window.scrollY / maximum_scroll, 1)
            : 0;

        to_top_button.style.setProperty("--p", progress);

        to_top_button.classList.toggle(
            "is_visible",
            window.scrollY > 500
        );
    }

    // Use requestAnimationFrame to avoid excessive scroll updates
    window.addEventListener(
        "scroll",
        function () {
            if (!update_waiting) {
                update_waiting = true;
                window.requestAnimationFrame(updateBackToTop);
            }
        },
        { passive: true }
    );

    window.addEventListener("resize", updateBackToTop);

    updateBackToTop();

    to_top_button.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: reduce_motion ? "auto" : "smooth"
        });
    });
}

/* =========================================================
   04. CARD EFFECTS
   Staggered entrance, mouse spotlight and gentle tilt.
   ========================================================= */

/* Add staggered animation order to cards */
function setupStaggeredAnimations() {
    var stagger_groups = [
        ".about_grid",
        ".bio",
        ".timeline",
        ".skills_grid",
        ".lang_grid",
        ".trailer_grid",
        ".award_grid",
        ".file_list",
        ".doc_list",
        ".exp_groups > div"
    ].join(", ");

    document.querySelectorAll(stagger_groups).forEach(function (group) {
        Array.prototype.forEach.call(
            group.children,
            function (child, index) {
                child.style.setProperty("--si", index);
            }
        );
    });
}

/* Add a gold spotlight effect when the pointer moves over cards */
function setupCardSpotlight() {
    var card_selector = [
        ".skill_card",
        ".award",
        ".tl_item",
        ".ticket",
        ".trailer",
        ".exp_item",
        ".project",
        ".file_card",
        ".doc",
        ".linkedin_card",
        ".facts",
        ".contact_form"
    ].join(", ");

    document.addEventListener(
        "pointermove",
        function (event) {
            // Only apply the spotlight when the pointer is over a card
            var card = event.target.closest
                ? event.target.closest(card_selector)
                : null;

            if (!card) {
                return;
            }

            var card_position = card.getBoundingClientRect();

            card.style.setProperty(
                "--cx",
                (event.clientX - card_position.left) + "px"
            );

            card.style.setProperty(
                "--cy",
                (event.clientY - card_position.top) + "px"
            );
        },
        { passive: true }
    );
}

/* Add a gentle 3D tilt effect to selected cards */
function setupCardTilt(selector, rotation_amount) {
    if (reduce_motion) {
        return;
    }

    document.querySelectorAll(selector).forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
            // Only apply the tilt effect when using a mouse
            if (event.pointerType !== "mouse") {
                return;
            }

            var card_position = card.getBoundingClientRect();

            if (!card_position.width || !card_position.height) {
                return;
            }

            var x =
                (event.clientX - card_position.left) /
                card_position.width - 0.5;

            var y =
                (event.clientY - card_position.top) /
                card_position.height - 0.5;

            card.style.setProperty(
                "--ry",
                (x * rotation_amount).toFixed(2) + "deg"
            );

            card.style.setProperty(
                "--rx",
                (-y * rotation_amount).toFixed(2) + "deg"
            );
        });

        card.addEventListener("pointerleave", function () {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
        });
    });
}

/* Apply tilt to document cards and achievement cards */
function setupDocumentAndAchievementEffects() {
    setupCardTilt(".file_card, .doc", 8);
    setupCardTilt(".award", 6);
}

/* =========================================================
   05. HERO
   Counters, projector light, poster tilt, ticker and scroll hint.
   ========================================================= */

/* Animate the statistics in the hero section */
function setupAnimatedCounters() {
    document.querySelectorAll(".count").forEach(function (counter) {
        var target = Number(counter.getAttribute("data-target"));

        if (isNaN(target)) {
            return;
        }

        // Display the final number immediately for reduced motion
        if (reduce_motion) {
            counter.textContent = target;
            return;
        }

        var start_time = null;

        function animateCounter(current_time) {
            if (start_time === null) {
                start_time = current_time;
            }

            var progress = Math.min(
                (current_time - start_time) / 1400,
                1
            );

            counter.textContent = Math.round(target * progress);

            if (progress < 1) {
                requestAnimationFrame(animateCounter);
            }
        }

        requestAnimationFrame(animateCounter);
    });
}

/* Make the projector light follow the mouse in the hero section */
function setupHeroProjectorLight() {
    if (!hero || reduce_motion) {
        return;
    }

    hero.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") {
            return;
        }

        var hero_position = hero.getBoundingClientRect();

        hero.style.setProperty(
            "--mx",
            (event.clientX - hero_position.left) + "px"
        );

        hero.style.setProperty(
            "--my",
            (event.clientY - hero_position.top) + "px"
        );
    });
}

/* Make the profile poster tilt slightly towards the mouse */
function setupPosterTilt() {
    var poster = document.querySelector(".poster");

    if (!poster || reduce_motion) {
        return;
    }

    poster.addEventListener("pointermove", function (event) {
        if (event.pointerType !== "mouse") {
            return;
        }

        var poster_position = poster.getBoundingClientRect();

        var x =
            (event.clientX - poster_position.left) /
            poster_position.width - 0.5;

        var y =
            (event.clientY - poster_position.top) /
            poster_position.height - 0.5;

        poster.style.setProperty(
            "--tilt_y",
            (x * 12).toFixed(2) + "deg"
        );

        poster.style.setProperty(
            "--tilt_x",
            (-y * 12).toFixed(2) + "deg"
        );
    });

    poster.addEventListener("pointerleave", function () {
        poster.style.setProperty("--tilt_x", "0deg");
        poster.style.setProperty("--tilt_y", "0deg");
    });
}

/* Create a moving ticker using the skill names in the Skills section */
function setupSkillsTicker() {
    var about = getElement("about");

    // Stop if there is nowhere to put it, or it already exists
    if (!main || !about || main.querySelector(".marquee")) {
        return;
    }

    var names = document.querySelectorAll("#skills .skill_name");

    if (!names.length) {
        return;
    }

    var marquee = document.createElement("div");
    marquee.className = "marquee";
    marquee.setAttribute("aria-hidden", "true");

    var track = document.createElement("div");
    track.className = "marquee_track";

    // Repeat the names 4 times so the sliding never leaves a gap
    for (var copy = 0; copy < 4; copy++) {
        var group = document.createElement("div");
        group.className = "marquee_group";

        names.forEach(function (name) {
            var item = document.createElement("span");
            item.textContent = name.textContent;
            group.appendChild(item);
        });

        track.appendChild(group);
    }

    marquee.appendChild(track);
    main.insertBefore(marquee, about);
}

/* Add a scroll hint at the bottom of the hero section */
function setupScrollHint() {
    if (!hero || hero.querySelector(".scroll_cue")) {
        return;
    }

    var cue = document.createElement("a");
    cue.className = "scroll_cue";
    cue.href = "#about";
    cue.setAttribute("aria-label", "Scroll to the synopsis");
    cue.innerHTML = "<i></i><span>Scroll</span>";

    hero.appendChild(cue);
}

/* =========================================================
   06. LANGUAGES
   Subtitle buttons on the language tickets.
   ========================================================= */

function setupLanguageSubtitles() {
    document.querySelectorAll(".subtitle_btn").forEach(function (button) {
        var subtitle = button.parentElement.querySelector(".subtitle");

        if (!subtitle) {
            return;
        }

        var original_language = subtitle.getAttribute("lang");

        button.addEventListener("click", function () {
            var is_translated =
                button.getAttribute("aria-pressed") !== "true";

            // Update the button's accessible pressed state
            button.setAttribute(
                "aria-pressed",
                is_translated ? "true" : "false"
            );

            // Switch the subtitle text
            subtitle.textContent = subtitle.getAttribute(
                is_translated ? "data-alt" : "data-original"
            );

            // Update the language attribute for screen readers
            subtitle.setAttribute(
                "lang",
                is_translated
                    ? subtitle.getAttribute("data-alt-lang")
                    : original_language
            );

            subtitle.classList.toggle("is_english", is_translated);

            // Restart the animation when the subtitle changes
            if (!reduce_motion) {
                subtitle.classList.remove("swap");
                void subtitle.offsetWidth;
                subtitle.classList.add("swap");
            }
        });
    });
}

/* =========================================================
   07. CURRENTLY EXPLORING
   Frame selection.
   ========================================================= */

/* Keep one frame selected at a time */
function setupExploreFrames() {
    document.querySelectorAll(".explore_reel .frame").forEach(function (frame) {
        frame.addEventListener("click", function () {
            document.querySelectorAll(".explore_reel .frame").forEach(function (card) {
                card.setAttribute(
                    "aria-pressed",
                    card === frame ? "true" : "false"
                );
            });
        });
    });
}

/* =========================================================
   08. FEATURED PROJECTS
   Edit project details in project_data.
   ========================================================= */

// Project text, tags and links (same order as the tabs in the HTML)
var project_data = [
    {
        category: "Web Development",
        title: "Lumière Cinema",
        description: "Built a responsive cinema website with movie browsing, showtimes, seat booking, food orders, accounts and reviews.",
        tags: ["HTML", "CSS", "JavaScript"],
        links: [
            { text: "Live demo", href: "../../Lumière Cinemas/home.html", className: "document-link" },
            { text: "Source code (ZIP)", href: "YOUR_LUMIERE_SOURCE_URL", className: "document-link" },
            { text: "View Report", href: "YOUR_LUMIERE_DOCUMENTATION_URL", className: "document-link" }
        ]
    },
    {
        category: "Database Management",
        title: "Cinema Database",
        description: "Designed a cinema database for movie, customer, booking, payment and food order records, including an ERD and SQL queries.",
        tags: ["SQL", "Database Design", "ERD", "Microsoft Access"],
        links: [
            { text: "View Report", href: "projects/database.pdf", className: "document-link" },
            { text: "Database (.accdb)", href: "projects/database.accdb", className: "document-link" }
        ]
    },
    {
        category: "Data Analytics",
        title: "Business Analytics Dashboard",
        description: "Built a Power BI dashboard to visualise business data, identify trends and present insights.",
        tags: ["Power BI", "Data Visualisation"],
        links: [
            { text: "View Report", href: "projects/business_analytics.pdf", className: "document-link" },
            { text: "Power BI File (.pbix)", href: "projects/business_analytics.pbix", className: "document-link" }
        ]
    },
    {
        category: "Application & UI Design",
        title: "SmartWeather App UI Design",
        description: "Designed a Java weather app UI with forecasts, city switching, alerts and AI suggestions.",
        tags: ["Java", "Canva"],
        links: [
            { text: "View Report", href: "projects/smartweather.pdf", className: "document-link" }
        ]
    },
    {
        category: "Python Programming",
        title: "Moodify",
        description: "Created a Python playlist manager for organising songs, tracking listening activity and earning achievements.",
        tags: ["Python", "Flowchart", "CLI Development", "File Handling"],
        links: [
            { text: "View Report", href: "projects/moodify_report.pdf", className: "document-link" },
            { text: "Source code (ZIP)", href: "projects/moodify.zip", className: "document-link" }
        ]
    }
];

/* Build the project artwork and handle the project tabs */
function setupProjectShowcase() {
    // Small helper: an SVG <text> element
    function t(x, y, text, size, color, extra) {
        return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + color +
            '" text-anchor="middle" ' + (extra || "") + '>' + text + '</text>';
    }

    // Small helper: a rounded rectangle
    function box(x, y, w, h, color, extra) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
            '" rx="5" fill="' + color + '" ' + (extra || "") + '/>';
    }

    var gold = "#F2C77E", cream = "#F5ECDD", dark = "#232033", rose = "#E0776F", mint = "#7FD6C2";
    var serif = 'font-family="Georgia, serif"';

    var art = [
        // 1. Lumière Cinema – online cinema website
        { label: "Web project", art:

            '<g class="float">' +

            // Website browser window
            box(30, 15, 180, 108, "#211D2D",
                'stroke="' + gold + '" stroke-width="2"') +

            // Browser navigation bar
            '<path d="M30 36H210" stroke="' + gold + '" opacity=".6"/>' +
            '<circle cx="42" cy="25" r="3" fill="#E0776F"/>' +
            '<circle cx="53" cy="25" r="3" fill="' + gold + '"/>' +
            '<circle cx="64" cy="25" r="3" fill="' + mint + '"/>' +

            // Cinema website logo
            t(130, 30, "LUMIÈRE CINEMA", 8, cream, 'font-weight="bold"') +

            // Movie poster 1
            box(43, 45, 38, 47, "#9D5368") +
            '<circle cx="62" cy="59" r="9" fill="#F2C77E" opacity=".8"/>' +
            '<path d="M43 85L55 70L64 79L72 67L81 85Z" fill="#35263E"/>' +

            // Movie poster 2
            box(89, 45, 38, 47, "#426B8B") +
            '<circle cx="108" cy="60" r="10" fill="#A9C9DF"/>' +
            '<path d="M89 85L101 72L111 78L119 68L127 85Z" fill="#25334D"/>' +

            // Movie poster 3
            box(135, 45, 38, 47, "#82613D") +
            '<circle cx="154" cy="60" r="10" fill="#F0BD5A"/>' +
            '<path d="M135 85L146 72L157 79L165 68L173 85Z" fill="#382A35"/>' +

            // Movie titles / poster details
            '<path d="M44 98H75M90 98H121M136 98H167" stroke="' + cream + '" stroke-width="2" stroke-linecap="round"/>' +

            // Booking button
            box(175, 45, 25, 47, "#40334D") +
            '<circle class="pulse" cx="187.5" cy="62" r="9" fill="' + gold + '"/>' +
            '<path d="M185 57L193 62L185 67Z" fill="#211D2D"/>' +
            t(187, 83, "BOOK", 6, cream, 'font-weight="bold"') +

            // Showtimes section
            '<path d="M43 109H197" stroke="' + gold + '" stroke-width="1" opacity=".6"/>' +
            t(120, 118, "NOW SHOWING  ·  BOOK TICKETS", 7, gold) +

            '</g>' +
            t(222, 32, "✦", 17, gold, 'class="pulse"') },

        // 2. Cinema Database – movie records flowing into database
        { label: "Database project", art:

            // Movie data entering the database
            '<g class="flow" fill="none" stroke="' + gold + '" stroke-width="2">' +
            '<path d="M25 35H75M25 68H75M25 101H75"/>' +
            '</g>' +

            // Movie record cards
            [25, 58, 91].map(function (y, i) {
                return '<g class="float d' + i + '">' +
                    '<rect x="8" y="' + y + '" width="24" height="19" rx="3" fill="#F5ECDD"/>' +
                    '<rect x="12" y="' + (y + 4) + '" width="7" height="11" rx="1" fill="' + rose + '"/>' +
                    '<path d="M22 ' + (y + 6) + 'h6M22 ' + (y + 11) + 'h6" stroke="#3D3B4D" stroke-width="1.5"/>' +
                    '</g>';
            }).join("") +

            // Stacked database cylinders
            [78, 56, 34].map(function (y, i) {
                return '<g class="float d' + i + '">' +
                    '<path d="M80 ' + y + 'v18c0 14 80 14 80 0V' + y + '" fill="#3D5A99" stroke="#8FB0F0" stroke-width="1.5"/>' +
                    '<ellipse cx="120" cy="' + y + '" rx="40" ry="10" fill="#8FB0F0" stroke="#DCE7FF" stroke-width="1.5"/>' +
                    '<circle class="blink d' + i + '" cx="148" cy="' + (y + 14) + '" r="3" fill="' + mint + '"/>' +
                    '</g>';
            }).join("") +

            // Connected movie data
            '<path class="flow" d="M160 68H195V42M160 90H195V105" stroke="' + gold + '" stroke-width="2" fill="none"/>' +
            '<circle class="pulse" cx="195" cy="42" r="5" fill="' + mint + '"/>' +
            '<circle class="pulse d2" cx="195" cy="105" r="5" fill="' + mint + '"/>' +

            // SQL label
            t(210, 80, "SQL", 10, cream, 'font-weight="bold" class="art_sql"') },

        // 3. Business Analytics – growing bars and trend line
        { label: "Analytics project", art:
            box(38, 15, 164, 105, cream) +
            [32, 48, 40, 68, 84].map(function (h, i) {
                return box(55 + i * 28, 105 - h, 17, h,
                    i === 4 ? "#E0A33E" : "#2A7F78",
                    'class="grow d' + (i % 3) + '"');
            }).join("") +
            '<polyline class="draw" pathLength="1" points="62,70 90,56 118,62 148,38 178,25" fill="none" stroke="' + rose + '" stroke-width="3"/>' +
            '<circle class="pulse" cx="178" cy="25" r="5" fill="' + rose + '"/>' },

        // 4. SmartWeather – phone with sun and moving cloud
        { label: "UI design", art:
            '<g class="float">' +
            box(78, 8, 84, 120, dark, 'stroke="' + cream + '" stroke-width="2"') +
            '<circle class="spin" cx="135" cy="42" r="20" fill="none" stroke="' + gold + '" stroke-width="4" stroke-dasharray="4 6"/>' +
            '<circle cx="135" cy="42" r="12" fill="' + gold + '"/>' +
            '<path class="drift" d="M88 76a13 13 0 0 1 13-15 18 18 0 0 1 32 8 9 9 0 0 1-2 17H99a12 12 0 0 1-11-10Z" fill="' + cream + '"/>' +
            '<path class="rain d1" d="M105 92l-4 9M125 92l-4 9" stroke="#6EA8DC" stroke-width="3"/>' +
            t(120, 116, "29°", 17, gold, serif) +
            '</g>' },

        // 5. Moodify – floating music player with spinning vinyl and equaliser
        { label: "Python project", art:
            '<g class="float">' +

            // Main music player body
            box(48, 35, 144, 85, "#A47AC5", 'stroke="#E9C9FF" stroke-width="2"') +
            box(55, 42, 130, 71, "#29213D") +

            // Vinyl record
            '<g class="spin">' +
            '<circle cx="87" cy="77" r="24" fill="#171322" stroke="#9D8FE0" stroke-width="3"/>' +
            '<circle cx="87" cy="77" r="17" fill="none" stroke="#6D5A8C" stroke-width="2"/>' +
            '<circle cx="87" cy="77" r="10" fill="#B49AD8"/>' +
            '<circle cx="87" cy="77" r="3" fill="#29213D"/>' +
            '</g>' +

            // Song information
            t(143, 64, "moodify", 13, cream, 'font-weight="bold"') +
            t(143, 79, "Music player", 8, "#C9B6DD") +

            // Progress bar
            '<rect x="119" y="89" width="49" height="4" rx="2" fill="#655477"/>' +
            '<rect x="119" y="89" width="30" height="4" rx="2" fill="' + gold + '"/>' +
            '<circle class="pulse" cx="149" cy="91" r="3" fill="' + cream + '"/>' +

            // Playback controls
            '<path d="M125 102l7-5v10Z M158 102l-7-5v10Z" fill="' + cream + '"/>' +
            '<rect x="138" y="97" width="3" height="10" rx="1" fill="' + gold + '"/>' +
            '<rect x="144" y="97" width="3" height="10" rx="1" fill="' + gold + '"/>' +

            '</g>' +

            // Animated equaliser bars on the left
            [16, 27, 38, 25].map(function (h, i) {
                return '<rect class="eq d' + (i % 3) + '" x="' +
                    (12 + i * 11) + '" y="' + (116 - h) +
                    '" width="6" height="' + h +
                    '" rx="3" fill="' + gold + '"/>';
            }).join("") +

            // Animated equaliser bars on the right
            [24, 37, 19, 31].map(function (h, i) {
                return '<rect class="eq d' + (i % 3) + '" x="' +
                    (178 + i * 11) + '" y="' + (116 - h) +
                    '" width="6" height="' + h +
                    '" rx="3" fill="' + gold + '"/>';
            }).join("") +

            // Floating music notes
            t(25, 42, "♪", 20, gold, 'class="pulse"') +
            t(215, 52, "♫", 22, cream, 'class="float d2"') },

        // 6. Digital Payments Research – payment card and contactless signal
        { label: "Research paper", art:
            '<g class="float">' +
            box(45, 38, 125, 78, gold, 'stroke="' + cream + '" stroke-width="2"') +
            '<path d="M45 57H170" stroke="' + dark + '" stroke-width="10"/>' +
            box(60, 75, 23, 17, dark) +
            t(130, 101, "2026", 12, dark) +
            '</g>' +
            '<path class="blink" d="M180 57a18 18 0 0 1 0 36" fill="none" stroke="' + cream + '" stroke-width="3"/>' +
            '<path class="blink d2" d="M190 45a30 30 0 0 1 0 60" fill="none" stroke="' + cream + '" stroke-width="3"/>' +
            '<circle class="pulse" cx="190" cy="76" r="4" fill="' + gold + '"/>' },

        // 7. Cyberbullying speech: speech bubbles and a heart
        { label: "Persuasive speech", art:
            '<g class="float">' + box(38, 24, 108, 50, cream) + '<path d="M62 72v18l20-18Z" fill="' + cream + '"/>' +
            t(92, 55, "Speak up.", 17, dark, serif) + '</g>' +
            '<g class="float d2">' + box(128, 62, 76, 44, rose) + '<path d="M180 104v16l-18-16Z" fill="' + rose + '"/>' +
            t(166, 93, "♥", 26, cream, 'class="pulse"') + '</g>' },

        // 8. AI essay: chip with signals running into it
        { label: "Argumentative essay", art:
            '<path class="flow" d="M10 45H90M10 90H90M150 45H230M150 90H230M120 0V35M120 100V135" stroke="' + mint + '" stroke-width="2" fill="none"/>' +
            box(88, 34, 64, 66, dark, 'stroke="' + gold + '" stroke-width="2"') +
            t(120, 77, "AI", 28, gold, serif + ' class="pulse"') +
            t(48, 30, "Threat?", 13, cream, 'class="blink"') + t(195, 122, "Chance?", 13, cream, 'class="blink d2"') },

        // 9. EcoFlow: sun, solar roof, rain and growing plants
        { label: "Sustainable design", art:
            '<circle class="pulse" cx="200" cy="26" r="14" fill="' + gold + '"/>' +
            '<path d="M55 46L75 28H180L165 46Z" fill="#6EA8DC" stroke="' + cream + '"/>' +
            '<path d="M68 46V112M155 46V112M80 92H142M20 112H220" stroke="' + cream + '" stroke-width="4" fill="none"/>' +
            [30, 46, 185].map(function (x, i) {
                return t(x, 110, "🌿", 20, mint, 'class="sway d' + i + '"');
            }).join("") +
            [90, 115, 140].map(function (x, i) {
                return '<circle class="rain d' + i + '" cx="' + x + '" cy="55" r="2.5" fill="#BFE3FF"/>';
            }).join("") }
    ];

    var artwork_panel = document.getElementById("projectArtwork");
    var project_tabs = document.querySelectorAll(".project_tab");

    var project_category = document.querySelector(".project_category");
    var project_title = document.querySelector(".project_info h3");
    var project_description = document.querySelector(".project_info > p:not(.project_category)");
    var project_tags = document.querySelector(".project_info .tags");
    var project_actions = document.querySelector(".project_actions");

    /* Display selected project */
    function showProject(index) {
        var project = project_data[index];
        var artwork = art[index];

        if (!project || !artwork) return;

        /* Update artwork */
        artwork_panel.innerHTML =
            '<span class="art_label">' +
            String(index + 1).padStart(2, "0") +
            " / " + artwork.label +
            '</span>' +
            '<svg class="art_scene" viewBox="0 0 240 135">' +
            artwork.art +
            '</svg>';

        /* Update project information */
        project_category.textContent = project.category;
        project_title.textContent = project.title;
        project_description.textContent = project.description;

        /* Update technology tags */
        project_tags.innerHTML = project.tags.map(function (tag) {
            return "<li>" + tag + "</li>";
        }).join("");

        /* Update project links */
        project_actions.innerHTML = project.links.map(function (link) {
            return '<a class="' + (link.className || "") +
                '" href="' + link.href +
                '" target="_blank" rel="noopener noreferrer">' +
                link.text + '</a>';
        }).join("");

        /* Update active tab */
        project_tabs.forEach(function (tab, tab_index) {
            var selected = tab_index === index;

            tab.classList.toggle("is_active", selected);
            tab.setAttribute("aria-selected", selected);
        });

        artwork_panel.parentElement.classList.remove(
            "project_colour_1",
            "project_colour_2",
            "project_colour_3",
            "project_colour_4",
            "project_colour_5"
        );

        artwork_panel.parentElement.classList.add(
            "project_colour_" + (index + 1)
        );

    }

    /* Tab click events */
    project_tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            showProject(index);
        });
    });

    /* Horizontal glass slider inside the artwork box */
    var slider = createElement("div", "glass_slider");
    var drag_start = null, dragged = false;
    var slides = project_data.map(function (project, index) {
        var card = createElement("button", "glass_card project_colour_" + (index + 1));
        card.type = "button";
        card.setAttribute("aria-label", "Show " + project.title);
        card.innerHTML = '<svg class="art_scene" viewBox="0 0 240 135" aria-hidden="true">' + art[index].art + '</svg>';
        card.appendChild(createElement("span", "", project.title));
        card.addEventListener("click", function () { if (!dragged) project_tabs[index].click(); });
        slider.appendChild(card);
        return card;
    });

    var position = null, target = 0, frame = 0;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function drawSlides() {
        slides.forEach(function (card, index) {
            var d = index - position, far = Math.min(Math.abs(d), 3);
            card.style.setProperty("--d", d.toFixed(4));
            card.style.setProperty("--far", far.toFixed(4));
            card.style.zIndex = 20 - Math.round(far * 2);
        });
    }

    function glide() {
        position += (target - position) * 0.09;
        if (Math.abs(target - position) < 0.002) position = target;
        drawSlides();
        frame = position === target ? 0 : requestAnimationFrame(glide);
    }

    function moveSlides() {
        var active = Math.max(0, Array.prototype.findIndex.call(project_tabs, function (tab) { return tab.classList.contains("is_active"); }));
        slides.forEach(function (card, index) { card.tabIndex = Math.abs(index - active) > 1 ? -1 : 0; });
        var changed = position !== null && active !== target;
        target = active;
        if (position === null || calm) { position = active; drawSlides(); return; }
        if (!frame) frame = requestAnimationFrame(glide);
        if (changed) {
            var info = document.getElementById("projectInfo");
            info.classList.remove("info_swap");
            void info.offsetWidth; /* restarts the fade */
            info.classList.add("info_swap");
        }
    }

    artwork_panel.parentElement.appendChild(slider);
    artwork_panel.parentElement.classList.add("has_slider");
    project_tabs.forEach(function (tab) { tab.addEventListener("click", moveSlides); });
    slider.addEventListener("pointerdown", function (event) { drag_start = event.clientX; dragged = false; });
    window.addEventListener("pointerup", function (event) {
        if (drag_start === null) return;
        var move = event.clientX - drag_start;
        drag_start = null;
        if (Math.abs(move) < 40) return;
        dragged = true;
        var active = Array.prototype.findIndex.call(project_tabs, function (tab) { return tab.classList.contains("is_active"); });
        var next = Math.max(0, Math.min(project_tabs.length - 1, active + (move < 0 ? 1 : -1)));
        project_tabs[next].click();
    });
    /* Mouse wheel over the icon box moves sideways; at either end the page scrolls as usual */
    var wheel_ready = 0;
    slider.addEventListener("wheel", function (event) {
        var delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
        if (!delta || event.ctrlKey) return;
        var active = Array.prototype.findIndex.call(project_tabs, function (tab) { return tab.classList.contains("is_active"); });
        var next = active + (delta > 0 ? 1 : -1);
        if (next < 0 || next >= project_tabs.length) return;
        event.preventDefault();
        if (Date.now() < wheel_ready) return;
        wheel_ready = Date.now() + 450;
        project_tabs[next].click();
    }, { passive: false });
    moveSlides();

    // A list of every project, shown only when the page is printed
    var print_list = createElement("div", "print_projects");
    print_list.hidden = true;

    project_data.forEach(function (project) {
        var card = createElement("article", "print_project");

        card.appendChild(createElement("h3", "", project.title));
        card.appendChild(createElement("small", "",
            project.category + " | " + project.tags.join(", ")));
        card.appendChild(createElement("p", "", project.description));
        print_list.appendChild(card);
    });

    document.querySelector(".project_layout").after(print_list);

    // Show the first project when the page loads
    showProject(0);
}

/* =========================================================
   09. EXPERIENCE AND LEADERSHIP
   Edit entries in experience_items.
   ========================================================= */

// Add or edit experience entries in this array.
// Optional properties: dates, photos and tags.
var experience_items = [
    {
        group: "Experience",
        role: "Tea Barista (Part-time)",
        org: "KOI Thé Malaysia · Setia Alam",
        dates: "Feb 2025 – May 2025",
        photos: [
            "Images/koi1.jpeg",
            "Images/koi2.jpeg"
        ],
        points: [
            "Prepared and served tea-based beverages according to KOI Thé quality standards.",
            "Assisted customers with drink selections and provided excellent customer service.",
            "Operated Point-of-Sale (POS) systems to process orders and payments accurately."
        ],
        tags: [
            "Barista",
            "Time management",
            "Problem solving",
            "Customer Service"
        ]
    },
    {
        group: "Leadership and activities",
        role: "Assistant Secretary & Photographer",
        org: "St. John Ambulance of Malaysia · Division Cadet Course 2024",
        dates: "May 2024",
        photos: [
            "Images/stjohn1.jpeg",
            "Images/stjohn2.jpeg",
            "Images/stjohn3.jpeg",
            "Images/stjohn4.png"
        ],
        points: [
            "Assisted the secretary in preparing meeting minutes, maintaining records and managing documentation.",
            "Recorded and organized meeting discussions, attendance lists, and event reports.",
            "Captured photographs and videos during activities."
        ],
        tags: [
            "Report writing",
            "Communication",
            "Video editing",
            "Event planning"
        ]
    },
    {
        group: "Leadership and activities",
        role: "Community Service Volunteer",
        org: "Old Folks’ Home Visit · Shan Xing Senior Citizens Welfare Organization",
        dates: "Mar 2026",
        photos: [
            "Images/volunteer1.png",
            "Images/volunteer2.png",
            "Images/volunteer3.png"
        ],
        points: [
            "Assisted in cleaning and maintaining the living environment of elderly residents.",
            "Donated essential items and daily necessities to support residents' needs.",
            "Participated in singing and conversations with residents to promote social interaction and emotional well-being."
        ],
        tags: [
            "Social Responsibility",
            "Elderly Care",
            "Community Engagement",
            "Empathy"
        ]
    }
];

/* Create the photo slideshow for an experience card */
function createExperienceSlideshow(item) {
    var photo_box = createElement("div", "exp_photo");
    var photo_track = createElement("div", "exp_photo_track");

    // Add all experience photos
    item.photos.forEach(function (source, index) {
        var image = document.createElement("img");

        image.src = source;
        image.alt = item.role + " photo " + (index + 1);
        image.loading = "lazy";

        if (index === 0) {
            image.classList.add("active");
        }

        photo_track.appendChild(image);
    });

    var previous_button = createElement(
        "button",
        "exp_photo_arrow prev"
    );

    previous_button.type = "button";
    previous_button.innerHTML = "&#10094;";
    previous_button.setAttribute("aria-label", "Previous photo");

    var next_button = createElement(
        "button",
        "exp_photo_arrow next"
    );

    next_button.type = "button";
    next_button.innerHTML = "&#10095;";
    next_button.setAttribute("aria-label", "Next photo");

    var photo_counter = createElement(
        "span",
        "exp_photo_counter",
        "01 / " + String(item.photos.length).padStart(2, "0")
    );

    var dots_container = createElement("div", "exp_photo_dots");

    // Create one navigation dot for each photo
    item.photos.forEach(function (source, index) {
        var dot = createElement("button", "exp_photo_dot");

        dot.type = "button";
        dot.setAttribute("aria-label", "Show photo " + (index + 1));

        if (index === 0) {
            dot.classList.add("active");
        }

        dots_container.appendChild(dot);
    });

    photo_box.appendChild(photo_track);
    photo_box.appendChild(previous_button);
    photo_box.appendChild(next_button);
    photo_box.appendChild(photo_counter);
    photo_box.appendChild(dots_container);

    // Set up slideshow controls
    var current_photo = 0;
    var slides = photo_track.querySelectorAll("img");
    var dot_buttons = dots_container.querySelectorAll("button");
    var slideshow_timer = null;

    function showPhoto(index) {
        current_photo = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slide_index) {
            slide.classList.toggle(
                "active",
                slide_index === current_photo
            );
        });

        dot_buttons.forEach(function (dot, dot_index) {
            dot.classList.toggle(
                "active",
                dot_index === current_photo
            );
        });

        photo_counter.textContent =
            String(current_photo + 1).padStart(2, "0") +
            " / " +
            String(slides.length).padStart(2, "0");
    }

    function stopSlideshow() {
        if (slideshow_timer) {
            clearInterval(slideshow_timer);
            slideshow_timer = null;
        }
    }

    function startSlideshow() {
        if (slides.length <= 1 || reduce_motion) {
            return;
        }

        stopSlideshow();

        slideshow_timer = window.setInterval(function () {
            showPhoto(current_photo + 1);
        }, 3500);
    }

    previous_button.addEventListener("click", function () {
        showPhoto(current_photo - 1);
        startSlideshow();
    });

    next_button.addEventListener("click", function () {
        showPhoto(current_photo + 1);
        startSlideshow();
    });

    dot_buttons.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showPhoto(index);
            startSlideshow();
        });
    });

    // Pause the slideshow while the visitor is using the controls
    photo_box.addEventListener("mouseenter", stopSlideshow);
    photo_box.addEventListener("mouseleave", startSlideshow);
    photo_box.addEventListener("focusin", stopSlideshow);
    photo_box.addEventListener("focusout", startSlideshow);

    // Allow visitors to swipe between photos on touchscreens
    var touch_start_x = 0;

    photo_box.addEventListener(
        "touchstart",
        function (event) {
            if (!event.changedTouches.length) {
                return;
            }

            touch_start_x = event.changedTouches[0].screenX;
            stopSlideshow();
        },
        { passive: true }
    );

    photo_box.addEventListener(
        "touchend",
        function (event) {
            if (!event.changedTouches.length) {
                return;
            }

            var touch_end_x = event.changedTouches[0].screenX;
            var difference = touch_start_x - touch_end_x;

            if (Math.abs(difference) > 40) {
                showPhoto(
                    current_photo + (difference > 0 ? 1 : -1)
                );
            }

            startSlideshow();
        },
        { passive: true }
    );

    startSlideshow();

    return photo_box;
}

/* Create one experience or leadership card */
function createExperienceCard(item) {
    var card = createElement("article", "exp_item");

    // Add the photo slideshow when photos are available
    if (item.photos && item.photos.length > 0) {
        card.appendChild(createExperienceSlideshow(item));
    }

    if (item.dates) {
        card.appendChild(
            createElement("span", "exp_date", item.dates)
        );
    }

    card.appendChild(
        createElement("h4", "exp_role", item.role)
    );

    if (item.org) {
        card.appendChild(
            createElement("p", "exp_org", item.org)
        );
    }

    // Add the responsibilities or activities
    if (item.points && item.points.length > 0) {
        var points_list = createElement("ul", "exp_points");

        item.points.forEach(function (point) {
            points_list.appendChild(
                createElement("li", "", point)
            );
        });

        card.appendChild(points_list);
    }

    // Add skill tags
    if (item.tags && item.tags.length > 0) {
        var tags_list = createElement("ul", "tags");

        item.tags.forEach(function (tag) {
            tags_list.appendChild(
                createElement("li", "", tag)
            );
        });

        card.appendChild(tags_list);
    }

    return card;
}

/* Display all experience and leadership entries */
function displayExperience() {
    var wrapper = getElement("exp_groups");

    if (!wrapper || !experience_items.length) {
        return;
    }

    // Clear previous content before generating the cards
    wrapper.innerHTML = "";

    var groups = [
        "Experience",
        "Leadership and activities"
    ];

    var icon_start =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true">';

    var group_icons = {
        "Experience":
            icon_start +
            '<rect x="3" y="7" width="18" height="13" rx="2"/>' +
            '<path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>' +
            '</svg>',

        "Leadership and activities":
            icon_start +
            '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>' +
            '</svg>'
    };

    groups.forEach(function (group_name) {
        var group_items = experience_items.filter(function (item) {
            return item.group === group_name;
        });

        if (!group_items.length) {
            return;
        }

        var column = createElement("div", "exp_col");
        var heading = createElement("h3", "exp_heading");
        var icon = createElement("span", "exp_heading_icon");

        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = group_icons[group_name] || "";

        heading.appendChild(icon);
        heading.appendChild(
            createElement("span", "", group_name)
        );

        column.appendChild(heading);

        group_items.forEach(function (item) {
            column.appendChild(createExperienceCard(item));
        });

        wrapper.appendChild(column);
    });

    wrapper.hidden = false;
}

/* =========================================================
   10. DOCUMENTS
   Filter buttons for the document cards.
   ========================================================= */

function setupDocumentFilters() {
    document.querySelectorAll(".filters").forEach(function (group) {
        var section = group.closest("section");

        if (!section) {
            return;
        }

        var filter_buttons = group.querySelectorAll(".chip");
        var document_cards = section.querySelectorAll("[data-cat]");

        filter_buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                var selected_filter =
                    button.getAttribute("data-filter");

                // Update the selected filter button
                filter_buttons.forEach(function (filter_button) {
                    var is_selected = filter_button === button;

                    filter_button.classList.toggle(
                        "is_active",
                        is_selected
                    );

                    filter_button.setAttribute(
                        "aria-pressed",
                        is_selected ? "true" : "false"
                    );
                });

                // Show only cards matching the selected category
                document_cards.forEach(function (card) {
                    var categories = card
                        .getAttribute("data-cat")
                        .split(" ");

                    var should_show =
                        selected_filter === "all" ||
                        categories.indexOf(selected_filter) !== -1;

                    card.hidden = !should_show;
                });
            });
        });
    });
}

/* =========================================================
   11. CONTACT
   Copy email address and check the contact form.
   ========================================================= */

/* Copy the portfolio email address */
function setupEmailCopy() {
    var copy_button = getElement("copy_email");
    var copy_note = getElement("copy_note");

    if (!copy_button || !copy_note) {
        return;
    }

    copy_button.addEventListener("click", function () {
        var email = "kyzing.0712@gmail.com";

        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(
                function () {
                    copy_note.textContent = "Copied " + email;
                },
                function () {
                    copy_note.textContent =
                        "Copy failed. The address is " + email;
                }
            );
        } else {
            copy_note.textContent =
                "Please copy it by hand: " + email;
        }
    });
}

/* Validate the contact form and prepare an email */
function setupContactForm() {
    var contact_form = getElement("contact_form");
    var form_note = getElement("form_note");

    if (!contact_form || !form_note) {
        return;
    }

    contact_form.addEventListener("submit", function (event) {
        event.preventDefault();

        var name_field = contact_form.elements.name;
        var email_field = contact_form.elements.email;
        var message_field = contact_form.elements.message;

        var first_invalid_field = null;

        // Check the required fields
        [name_field, email_field, message_field].forEach(
            function (field) {
                var value = field.value.trim();

                var is_valid =
                    value !== "" &&
                    (
                        field !== email_field ||
                        /^\S+@\S+\.\S+$/.test(value)
                    );

                field.setAttribute(
                    "aria-invalid",
                    is_valid ? "false" : "true"
                );

                if (!is_valid && !first_invalid_field) {
                    first_invalid_field = field;
                }
            }
        );

        // Stop if any required field is invalid
        if (first_invalid_field) {
            form_note.className = "form_note is_error";
            form_note.textContent =
                "Please fill in your name, a valid email and a message.";

            first_invalid_field.focus();
            return;
        }

        var phone_field = contact_form.elements.phone;
        var subject_field = contact_form.elements.subject;
        var code_field = contact_form.elements.code;

        var phone = phone_field ? phone_field.value.trim() : "";

        var subject =
            subject_field && subject_field.value.trim()
                ? subject_field.value.trim()
                : "Message from my portfolio";

        var phone_text = "";

        if (phone) {
            var phone_code = code_field ? code_field.value : "";
            phone_text = "\nPhone: " + phone_code + " " + phone;
        }

        var email_body =
            message_field.value.trim() +
            "\n\nFrom: " + name_field.value.trim() +
            "\nEmail: " + email_field.value.trim() +
            phone_text;

        form_note.className = "form_note";
        form_note.textContent =
            "Opening your email app. Press send there to finish.";

        var mailto_link =
            "mailto:kyzing.0712@gmail.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(email_body);

        window.location.href = mailto_link;
    });
}

/* =========================================================
   12. START THE PAGE
   Every setup function is called here, in order.
   ========================================================= */

initialiseTheme();
setupThemeToggle();

setupScrollReveal();
setupActiveNavigation();
setupScrollProgress();
setupStaggeredAnimations();
setupCardSpotlight();

setupAnimatedCounters();
setupHeroProjectorLight();
setupPosterTilt();
setupSkillsTicker();
setupScrollHint();

setupDocumentFilters();
setupLanguageSubtitles();
displayExperience();
setupDocumentAndAchievementEffects();
setupEmailCopy();
setupContactForm();
setupBackToTopButton();
setupProjectShowcase();
setupExploreFrames();