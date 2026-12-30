"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        [...root.querySelectorAll(selector)];

    const root = document.documentElement;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const EMAIL = "sofiaee0420@gmail.com";

    // Add your actual LinkedIn profile URL here.
    const LINKEDIN_URL = "";

    const THEME_KEY = "theme";

    const formatNumber = number =>
        String(number).padStart(2, "0");


    /* ========================================
       01. DARK / LIGHT MODE SYNC
    ======================================== */

    const themeToggle = $("#themeToggle");

    function readTheme() {
        try {
            return localStorage.getItem(THEME_KEY) === "light"
                ? "light"
                : "dark";
        } catch {
            return root.dataset.theme === "light"
                ? "light"
                : "dark";
        }
    }

    function applyTheme(theme, save = false) {

        const selectedTheme =
            theme === "light" ? "light" : "dark";

        root.dataset.theme = selectedTheme;

        themeToggle.textContent =
            selectedTheme === "dark"
                ? "☀ Light"
                : "☾ Dark";

        themeToggle.setAttribute(
            "aria-label",
            selectedTheme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        if (save) {
            try {
                localStorage.setItem(
                    THEME_KEY,
                    selectedTheme
                );
            } catch (error) {
                console.warn(
                    "Theme could not be saved.",
                    error
                );
            }
        }
    }

    applyTheme(readTheme());

    themeToggle.addEventListener("click", () => {

        const nextTheme =
            root.dataset.theme === "dark"
                ? "light"
                : "dark";

        applyTheme(nextTheme, true);
    });

    // Synchronise theme changes from Cinema.
    window.addEventListener("storage", event => {

        if (
            event.key === THEME_KEY ||
            event.key === null
        ) {
            applyTheme(readTheme());
        }
    });

    window.addEventListener("pageshow", () => {
        applyTheme(readTheme());
    });

    window.addEventListener("focus", () => {
        applyTheme(readTheme());
    });


    /* ========================================
       02. TOAST MESSAGE
    ======================================== */

    let toastTimer;

    function showToast(message) {

        const toast = $("#toast");

        clearTimeout(toastTimer);

        toast.textContent = message;
        toast.hidden = false;

        toastTimer = setTimeout(() => {
            toast.hidden = true;
        }, 3500);
    }


    /* ========================================
       03. HEADER & SCROLL PROGRESS
    ======================================== */

    const header = $(".portfolio-header");
    const navLinks = $$(".portfolio-nav a");
    const sections = $$("main section[id]");

    function updateHeaderHeight() {

        root.style.setProperty(
            "--header-h",
            `${header.offsetHeight}px`
        );
    }

    updateHeaderHeight();

    window.addEventListener(
        "resize",
        updateHeaderHeight
    );

    if ("ResizeObserver" in window) {

        const headerObserver =
            new ResizeObserver(updateHeaderHeight);

        headerObserver.observe(header);
    }

    let activeSection = "";

    function updateScroll() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollHeight > 0
            ? Math.min(
                100,
                Math.max(
                    0,
                    scrollTop / scrollHeight * 100
                )
            )
            : 0;

        $("#scrollProgress").style.width =
            `${percentage}%`;

        let current = "home";

        sections.forEach(section => {

            const top =
                section.getBoundingClientRect().top;

            if (top <= header.offsetHeight + 80) {
                current = section.id;
            }
        });

        if (
            scrollHeight > 0 &&
            scrollTop >= scrollHeight - 5
        ) {
            current = "contact";
        }

        if (current !== activeSection) {

            activeSection = current;

            navLinks.forEach(link => {

                const isActive =
                    link.getAttribute("href") ===
                    `#${current}`;

                link.classList.toggle(
                    "active",
                    isActive
                );

                if (isActive) {

                    link.setAttribute(
                        "aria-current",
                        "location"
                    );

                } else {

                    link.removeAttribute(
                        "aria-current"
                    );
                }
            });
        }
    }

    window.addEventListener(
        "scroll",
        updateScroll,
        { passive: true }
    );

    updateScroll();


    /* ========================================
       04. HOME BACKGROUND & PORTRAIT
    ======================================== */

    const hero = $(".hero");
    /* Global Mouse Glow */

    if (!reducedMotion) {

        document.addEventListener("pointermove", event => {

            document.body.style.setProperty(
                "--glow-x",
                `${event.clientX}px`
            );

            document.body.style.setProperty(
                "--glow-y",
                `${event.clientY}px`
            );

    }, { passive: true });

}

    if (!reducedMotion) {

        hero.addEventListener(
            "pointermove",
            event => {

                const rect =
                    hero.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) /
                    rect.width * 100;

                const y =
                    (event.clientY - rect.top) /
                    rect.height * 100;

                hero.style.setProperty(
                    "--mouse-x",
                    `${x}%`
                );

                hero.style.setProperty(
                    "--mouse-y",
                    `${y}%`
                );
            }
        );

        hero.addEventListener("pointerleave", () => {

            hero.style.setProperty(
                "--mouse-x",
                "80%"
            );

            hero.style.setProperty(
                "--mouse-y",
                "20%"
            );
        });
    }

    const portrait = $(".portrait-inner img");

    const portraitFallback =
        $(".portrait-fallback");

    function showPortraitFallback() {

        portrait.hidden = true;
        portraitFallback.hidden = false;
    }

    portrait.addEventListener(
        "error",
        showPortraitFallback
    );

    if (
        portrait.complete &&
        portrait.naturalWidth === 0
    ) {
        showPortraitFallback();
    }


    /* ========================================
       05. SCROLL REVEAL & NUMBER COUNTER
    ======================================== */

    function animateCounter(element) {

        if (element.dataset.animated) return;

        element.dataset.animated = "true";

        const target =
            Number(element.dataset.count);

        if (reducedMotion) {

            element.textContent =
                formatNumber(target);

            return;
        }

        const start = performance.now();
        const duration = 900;

        function tick(now) {

            const progress = Math.min(
                (now - start) / duration,
                1
            );

            const value =
                Math.floor(progress * target);

            element.textContent =
                formatNumber(value);

            if (progress < 1) {
                requestAnimationFrame(tick);
            }
        }

        requestAnimationFrame(tick);
    }

    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        const revealObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add(
                        "visible"
                    );

                    $$(
                        "[data-count]",
                        entry.target
                    ).forEach(animateCounter);

                    revealObserver.unobserve(
                        entry.target
                    );
                });

            }, {
                threshold: 0.05
            });

        root.classList.add("js-enabled");

        $$(".reveal").forEach(element => {

            revealObserver.observe(element);
        });

    } else {

        $$(".reveal").forEach(element => {

            element.classList.add("visible");
        });

        $$("[data-count]").forEach(
            animateCounter
        );
    }


    /* ========================================
       06. EDUCATION ACCORDION
    ======================================== */

    const educationItems =
        $$(".education-item");

    educationItems.forEach(item => {

        item.addEventListener("toggle", () => {

            if (!item.open) return;

            educationItems.forEach(other => {

                if (other !== item) {
                    other.open = false;
                }
            });
        });
    });


    /* ========================================
       07. SKILLS
    ======================================== */

    const skills = [
        {
            icon: "&lt;/&gt;",
            short: "HTML / CSS",
            name: "HTML & CSS",

            description:
                "Building responsive and visually engaging websites.",

            percentage: 85,
            level: "Developing"
        },
        {
            icon: "{ }",
            short: "JS",
            name: "JavaScript",

            description:
                "Creating interactive and dynamic web experiences.",

            percentage: 60,
            level: "Beginner"
        },
        {
            icon: "Py",
            short: "Python",
            name: "Python",

            description:
                "Developing programming logic and practical applications.",

            percentage: 75,
            level: "Developing"
        },
        {
            icon: "♨",
            short: "Java",
            name: "Java",

            description:
                "Building object-oriented applications and graphical interfaces.",

            percentage: 40,
            level: "Exploring"
        },
        {
            icon: "◇",
            short: "Design",
            name: "UI / UX Design",

            description:
                "Exploring creative layouts and user-friendly interfaces.",

            percentage: 70,
            level: "Exploring"
        }
    ];

    const skillTabs = $("#skillTabs");
    const skillPanel = $("#skillPanel");

    skillTabs.innerHTML =
        skills.map((skill, index) => `

            <button class="skill-tab"
                    type="button"
                    data-skill="${index}"
                    aria-pressed="false">

                <span class="skill-icon">
                    ${skill.icon}
                </span>

                <span class="skill-name">
                    ${skill.short}
                </span>

            </button>

        `).join("");

    function selectSkill(index) {

        const skill = skills[index];

        $$(".skill-tab").forEach((button, i) => {

            const active = i === index;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        skillPanel.innerHTML = `

            <div class="fade-in">

                <span class="eyebrow">
                    TOOL ${formatNumber(index + 1)} / 05
                </span>

                <h3>${skill.name}</h3>

                <p>${skill.description}</p>

                <div class="skill-meter"
                     role="progressbar"
                     aria-label="${skill.name} self-assessment"
                     aria-valuemin="0"
                     aria-valuemax="100"
                     aria-valuenow="${skill.percentage}">

                    <span style="width:${skill.percentage}%"></span>

                </div>

                <span class="skill-level">
                    ${skill.level}
                </span>

            </div>
        `;
    }

    $$(".skill-tab").forEach(button => {

        button.addEventListener("click", () => {

            selectSkill(
                Number(button.dataset.skill)
            );
        });
    });

    selectSkill(0);


    /* ========================================
       08. LANGUAGES — REAL AUDIO
    ======================================== */

    const languages = [
        {
            name: "Mandarin",
            level: "Native",
            rating: 5,
            phrase: "你好，很高兴认识你！",
            audio: "../audio/mandarin.mp3"
        },
        {
            name: "English",
            level: "Advanced",
            rating: 4,
            phrase: "Nice to meet you!",
            audio: "../audio/english.mp3"
        },
        {
            name: "Bahasa Melayu",
            level: "Advanced",
            rating: 4,
            phrase: "Selamat berkenalan!",
            audio: "../audio/malay.mp3"
        },
        {
            name: "Hokkien",
            level: "Conversational",
            rating: 3,
            phrase: "食饱未？",
            audio: "../audio/hokkien.mp3"
        }
    ];

    const languageGrid = $("#languageGrid");

    function createWave(index) {

        return Array.from(
            { length: 20 },
            (_, i) => {

                const height =
                    8 + Math.abs(
                        Math.sin(i * 1.5 + index) *
                        Math.cos(i * .3)
                    ) * 36;

                const speed =
                    .4 + (i % 5) * .17;

                return `

                    <span style="
                        --wave-height:${height}px;
                        --wave-speed:${speed}s;
                        --wave-delay:-${i * .12}s;
                    "></span>

                `;
            }
        ).join("");
    }

    languageGrid.innerHTML =
        languages.map((language, index) => `

            <article class="language-card"
                     data-language="${index}">

                <div class="language-top">

                    <span class="language-number">
                        ${formatNumber(index + 1)}
                    </span>

                    <div class="language-info">

                        <h3>${language.name}</h3>

                        <p>
                            ${language.level} ·

                            <span class="language-rating">
                                ${language.rating}/5
                            </span>
                        </p>

                    </div>

                    <div class="sound-wave"
                         aria-hidden="true">

                        ${createWave(index)}

                    </div>

                </div>

                <div class="language-bottom">

                    <span class="language-phrase">
                        ${language.phrase}
                    </span>

                    <div class="audio-controls">

                        <span class="eyebrow">
                            TR ${formatNumber(index + 1)}
                        </span>

                        <button class="play-button"
                                type="button"
                                aria-label="Play ${language.name}"
                                aria-pressed="false">

                            ▶

                        </button>

                    </div>

                </div>

                <audio preload="none"
                       src="${language.audio}">
                </audio>

            </article>

        `).join("");

    const languageCards =
        $$(".language-card");

    let activeAudio = null;
    let playbackRequest = 0;

    function updateAudioUI(card, playing) {

        const button =
            $(".play-button", card);

        const language =
            languages[
                Number(card.dataset.language)
            ];

        card.classList.toggle(
            "playing",
            playing
        );

        button.textContent =
            playing ? "Ⅱ" : "▶";

        button.setAttribute(
            "aria-pressed",
            String(playing)
        );

        button.setAttribute(
            "aria-label",
            `${playing ? "Pause" : "Play"} ${language.name}`
        );
    }

    function stopOtherAudio(currentAudio) {

        languageCards.forEach(card => {

            const audio = $("audio", card);

            if (audio !== currentAudio) {

                audio.pause();

                if (audio.readyState > 0) {
                    audio.currentTime = 0;
                }

                updateAudioUI(card, false);
            }
        });
    }

    languageCards.forEach(card => {

        const audio = $("audio", card);

        const button =
            $(".play-button", card);

        audio.loop = false;

        button.addEventListener(
            "click",
            async () => {

                const request =
                    ++playbackRequest;

                if (
                    activeAudio === audio &&
                    !audio.paused
                ) {
                    audio.pause();
                    return;
                }

                stopOtherAudio(audio);

                activeAudio = audio;

                if (audio.ended) {
                    audio.currentTime = 0;
                }

                try {

                    await audio.play();

                    if (activeAudio !== audio) {
                        audio.pause();
                    }

                } catch (error) {

                    if (
                        request !== playbackRequest
                    ) return;

                    updateAudioUI(card, false);

                    if (activeAudio === audio) {
                        activeAudio = null;
                    }

                    showToast(
                        "Unable to play this recording. " +
                        "Please check the audio file."
                    );
                }
            }
        );

        audio.addEventListener("playing", () => {

            if (activeAudio !== audio) {

                audio.pause();

                return;
            }

            updateAudioUI(card, true);
        });

        audio.addEventListener("pause", () => {

            updateAudioUI(card, false);
        });

        audio.addEventListener("waiting", () => {

            updateAudioUI(card, false);
        });

        // Stop automatically when audio finishes.
        audio.addEventListener("ended", () => {

            audio.currentTime = 0;

            updateAudioUI(card, false);

            if (activeAudio === audio) {
                activeAudio = null;
            }
        });

        audio.addEventListener("error", () => {

            updateAudioUI(card, false);
        });
    });


    /* ========================================
       09. PROJECT DATA — NO VIDEO DEMO
    ======================================== */

    const projects = [
        {
            name: "Lumière Cinema",

            category:
                "WEB DEVELOPMENT · TEAM PROJECT",

            description:
                "A cinema website designed around movie browsing, " +
                "ticket booking and an engaging cinema experience.",

            tags: [
                "HTML",
                "CSS",
                "JavaScript"
            ],

            report: "docs/cinema-report.pdf",
            reportLabel: "View Report",

            website:
                "../../../Lumi%C3%A8re%20Cinemas/home.html"
        },
        {
            name: "Music Playlist Manager",

            category:
                "PYTHON APPLICATION",

            description:
                "A playlist management project for organising songs " +
                "and managing music playlists and exporting listening summaries through programming.",

            tags: [
                "Python",
                "Playlist Management"
            ],

            report: "../pdf/mpm.pdf",
            reportLabel: "View Report",

            source: "../zip/mpm.zip"
        },
        {
            name: "FoodTiger",

            category:
                "DATABASE APPLICATION",

            description:
                "A database project for a food delivery and restaurant management system, focusing on relational database design, data organisation and SQL.",

            tags: [
                "SQL",
                "ERD",
                "Database Design"
            ],
            
            report: "../pdf/Databse.pdf",
            reportLabel: "View Report",
        },
        {
            name: "Conceptual Paper - Review & Research",

            category:
                "ACADEMIC RESEARCH",

            description:
                "A conceptual paper exploring the influence of nighttime smartphone use through academic research and literature review.",

            tags: [
                "Literature Review",
                "Research",
                "Academic Writing"
            ],

            report: "../pdf/Conceptualpaper.pdf",
            reportLabel: "View Report",
        },
        {
            name: "Cinema Ticket Booking System - Database",

            category:
                "DATABASE DESIGN · ACADEMIC PROJECT",

            description:
                "A database design project for a cinema ticket booking system, focusing on data organisation, relational database modelling and SQL.",

            tags: [
                "SQL",
                "Database Design",
                "Academic Research"
            ],

            report: "../pdf/math.pdf",
            reportLabel: "View Report",
        }
    ];


    /* ========================================
       10. IMAGE FALLBACK
    ======================================== */

    function renderImage(
        container,
        src,
        title,
        subtitle
    ) {

        container.replaceChildren();

        const image =
            document.createElement("img");

        image.alt = `${title} — ${subtitle}`;

        image.addEventListener("error", () => {

            if (!container.contains(image)) return;

            image.remove();

            const placeholder =
                document.createElement("div");

            placeholder.className =
                "image-placeholder";

            const heading =
                document.createElement("strong");

            heading.textContent = title;

            const description =
                document.createElement("small");

            description.textContent =
                `${subtitle} · IMAGE NOT AVAILABLE`;

            placeholder.append(
                heading,
                description
            );

            container.append(placeholder);
        });

        container.append(image);

        image.src = src;
    }


    /* ========================================
   11. PROJECT SHOWCASE — STATIC COVER
======================================== */

const projectTabs = $("#projectTabs");

projectTabs.innerHTML = projects.map((project, index) => `

    <button class="project-tab"
            type="button"
            data-project="${index}"
            aria-pressed="false">

        <span class="eyebrow">
            PROJECT ${formatNumber(index + 1)}
        </span>

        <strong>${project.name}</strong>

    </button>

`).join("");

const projectArtworks = [

    /* 01 — LUMIÈRE CINEMA */

    {
        theme: "cinema",

        svg: `
            <svg class="artwork-icon"
                 viewBox="0 0 280 150"
                 aria-hidden="true">

                <g class="ticket-art">

                    <rect x="55" y="30"
                          width="170" height="90"
                          rx="10"
                          fill="#211820"
                          stroke="currentColor"
                          stroke-width="2"/>

                    <path d="M95 30 V120"
                          stroke="currentColor"
                          stroke-dasharray="4 6"/>

                    <path d="M165 48
                             L173 66
                             L193 68
                             L178 81
                             L183 101
                             L165 90
                             L147 101
                             L152 81
                             L137 68
                             L157 66 Z"
                          fill="currentColor"/>

                    <g stroke="currentColor"
                       stroke-width="2"
                       opacity=".7">

                        <path d="M68 49 H82"/>
                        <path d="M68 61 H82"/>
                        <path d="M68 73 H82"/>
                        <path d="M68 85 H82"/>
                        <path d="M68 97 H82"/>

                    </g>

                </g>

                <path class="artwork-sparkle"
                      d="M245 10
                         L249 22
                         L261 26
                         L249 30
                         L245 42
                         L241 30
                         L229 26
                         L241 22 Z"
                      fill="currentColor"/>

                <circle cx="30" cy="115" r="3"
                        fill="currentColor"/>

            </svg>
        `
    },

    /* 02 — MUSIC PLAYLIST MANAGER */

    {
        theme: "music",

        svg: `
            <svg class="artwork-icon"
                 viewBox="0 0 280 150"
                 aria-hidden="true">

                <g fill="none"
                   stroke="currentColor"
                   stroke-linecap="round">

                    <path d="M88 82 V65
                             A52 52 0 0 1 192 65
                             V82"
                          stroke-width="7"/>

                    <circle cx="140" cy="79" r="25"
                            stroke-width="1.5"
                            opacity=".7"/>

                </g>

                <g fill="currentColor">

                    <rect x="79" y="65"
                          width="23" height="48"
                          rx="9"/>

                    <rect x="178" y="65"
                          width="23" height="48"
                          rx="9"/>

                    <path d="M134 66
                             L153 79
                             L134 92 Z"/>

                </g>

                <g class="music-wave"
                   fill="currentColor"
                   opacity=".65">

                    <rect x="14" y="73"
                          width="4" height="14" rx="2"/>

                    <rect x="24" y="63"
                          width="4" height="34" rx="2"/>

                    <rect x="34" y="55"
                          width="4" height="50" rx="2"/>

                    <rect x="44" y="66"
                          width="4" height="28" rx="2"/>

                    <rect x="54" y="72"
                          width="4" height="16" rx="2"/>

                    <rect x="222" y="72"
                          width="4" height="16" rx="2"/>

                    <rect x="232" y="66"
                          width="4" height="28" rx="2"/>

                    <rect x="242" y="55"
                          width="4" height="50" rx="2"/>

                    <rect x="252" y="63"
                          width="4" height="34" rx="2"/>

                    <rect x="262" y="73"
                          width="4" height="14" rx="2"/>

                </g>

            </svg>
        `
    },

    /* 03 — QUICKBITE */

    {
        theme: "food",

        svg: `
            <svg class="artwork-icon"
                 viewBox="0 0 280 150"
                 aria-hidden="true">

                <g class="food-art"
                   fill="none"
                   stroke="currentColor"
                   stroke-width="3"
                   stroke-linecap="round">

                    <circle cx="150" cy="75" r="62"
                            opacity=".35"/>

                    <circle cx="150" cy="75" r="49"/>

                    <path d="M128 49 V66
                             Q140 82 152 66
                             V49"/>

                    <path d="M140 49 V103"/>

                    <path d="M174 48
                             Q155 68 174 81
                             V103 Z"/>

                    <path d="M46 58 H70"/>
                    <path d="M32 75 H65"/>
                    <path d="M46 92 H70"/>

                </g>

            </svg>
        `
    },

    /* 04 — CONCEPTUAL PAPER */

{
    theme: "research",

    svg: `
        <svg class="artwork-icon"
             viewBox="0 0 280 150"
             aria-hidden="true">

            <g class="research-art"
               stroke="currentColor"
               stroke-width="2"
               stroke-linejoin="round"
               fill="none">

                <!-- Research Paper -->

                <path d="M90 15
                         H148
                         L172 39
                         V125
                         H90 Z"
                      fill="#252a36"/>

                <!-- Folded Corner -->

                <path d="M148 15 V39 H172"/>

                <!-- Text Lines -->

                <g opacity=".8"
                   stroke-linecap="round">

                    <path d="M105 48 H145"/>
                    <path d="M105 61 H151"/>
                    <path d="M105 74 H139"/>
                    <path d="M105 87 H130"/>
                    <path d="M105 100 H125"/>

                </g>

                <!-- Magnifying Glass -->

                <circle cx="170" cy="90"
                        r="28"
                        fill="#303a49"
                        stroke-width="3"/>

                <path d="M190 110 L213 133"
                      stroke-width="8"
                      stroke-linecap="round"/>

                <path d="M154 86
                         Q157 73 170 73"
                      stroke-linecap="round"
                      opacity=".7"/>

            </g>

            <!-- Decorative Sparkle -->

            <path class="artwork-sparkle"
                  d="M65 24
                     L69 35
                     L80 39
                     L69 43
                     L65 54
                     L61 43
                     L50 39
                     L61 35 Z"
                  fill="currentColor"/>

            <circle cx="220" cy="45"
                    r="3"
                    fill="currentColor"/>

        </svg>
    `
},
        {
    theme: "booking",

    svg: `
        <svg class="artwork-icon"
             viewBox="0 0 280 150"
             aria-hidden="true">

            <g class="booking-art"
               stroke="currentColor"
               stroke-width="1.6">

                <!-- Cinema Layout -->

                <rect x="55" y="10"
                      width="170" height="130"
                      rx="9"
                      fill="#24212e"/>

                <!-- Cinema Screen -->

                <path d="M81 32 Q140 19 199 32"
                      stroke-width="3"
                      stroke-linecap="round"
                      fill="none"/>

                <!-- Cinema Seats -->

                <g fill="#393342" opacity=".65">

                    ${Array.from({ length: 15 }, (_, i) => `
                        <rect
                            x="${82 + (i % 5) * 25}"
                            y="${51 + Math.floor(i / 5) * 24}"
                            width="17"
                            height="16"
                            rx="4"/>
                    `).join("")}

                </g>

                <!-- Selected Seats -->

                <g class="selected-seats"
                   fill="currentColor">

                    <rect x="132" y="75"
                          width="17" height="16" rx="4"/>

                    <rect x="157" y="75"
                          width="17" height="16" rx="4"/>

                </g>

                <!-- Confirmed Ticket -->

                <g transform="translate(203 114) rotate(-12)">

                    <rect width="66" height="36"
                          rx="5"
                          fill="currentColor"/>

                    <path d="M18 0 V36"
                          stroke="#282330"
                          stroke-dasharray="3 3"/>

                    <path d="M31 18 L38 25 L52 10"
                          stroke="#282330"
                          stroke-width="3"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          fill="none"/>

                </g>

            </g>

        </svg>
    `
}
];

function selectProject(index) {

    const project = projects[index];

    $$(".project-tab").forEach((button, i) => {

        const active = i === index;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );
    });

    const artwork = projectArtworks[index];
    const artworkContainer = $("#projectArtwork");

    artworkContainer.className =
        `project-artwork ${artwork.theme}`;

    artworkContainer.innerHTML = `
        ${artwork.svg}

        <h3 class="artwork-title">
            ${project.name}
        </h3>
    `;

    const extraLink = project.website
        ? `<a class="btn btn-primary"
              href="${project.website}"
              target="_blank"
              rel="noopener">
              Visit Website ↗
        </a>`

        : project.source
        ? `<a class="btn btn-primary"
              href="${project.source}"
              download>
              Download Source ZIP ↓
        </a>`

        : "";

    $("#projectInfo").innerHTML = `

        <div class="fade-in">

            <span class="eyebrow">
                ${project.category}
            </span>

            <h3>${project.name}</h3>

            <p>${project.description}</p>

            <div class="tags">

                ${project.tags.map(tag => `
                    <span class="tag">${tag}</span>
                `).join("")}

            </div>

            <div class="button-group">

                ${extraLink}

                <a class="btn ${!project.source && !project.website ? "btn-primary" : ""}"
                    href="${project.report}"
                    target="_blank"
                    rel="noopener">
                    ${project.reportLabel || "View Report"} ↗
                </a>

            </div>

        </div>
    `;
}

$$(".project-tab").forEach(button => {

    button.addEventListener("click", () => {

        selectProject(
            Number(button.dataset.project)
        );

    });
});

selectProject(0);


    /* ========================================
       12. EXPERIENCES
    ======================================== */

    const experiences = [
        {
            name: "Soup Kitchen (Kechara) Volunteering",

            description:
                "Participated in a food distribution programme in Kechara, Kuala Lumpur, assisting in distributing meals to OKU, homeless individuals and supporting underprivileged communities.",

            tags: [
                "Community Service",
                "SDG 2 - Zero Hunger",
                "Volunteering",
                "Teamwork"
            ],

            photos: [
                "../picture/Kechara.jpeg",
                "../picture/Kechara2.jpeg",
                "../picture/Kechara3.jpeg"
            ]
        },
        {
            name: "Student Leadership & Campus Engagement",

            description:
                "Served as an Open Day Ambassador and club committee member, contributing to campus events, student engagement and club activities while developing leadership, communication, teamwork and organisational skills.",

            tags: [
                "Open Day Ambassador",
                "Club Committee",
                "Event Coordinator",
                "Communication",
                "Teamwork"
            ],

            photos: [
                "../picture/mistelol.jpeg",
                "../picture/committee1.jpeg",
                "../picture/committee2.jpeg",
                "../picture/committee3.jpeg",
                "../picture/committee4.jpeg",
                "../picture/committe5.jpeg"
            ]
        },
        {
            name: "Part-Time Event Crew",

            description:
                "Worked in various event roles, including game assistant, promoter and brand ambassador. Gained hands-on experience in customer engagement, product promotion and event operations while developing communication, adaptability and teamwork skills.",

            tags: [
                "Event Operations",
                "Customer Engagement",
                "Brand Promotion",
                "Communication",
                "Teamwork"
            ],

            photos: [
                "../picture/job1.jpeg",
                "../picture/job2.jpeg",
                "../picture/job3.jpeg",
                "../picture/job4.jpeg",
                "../picture/job5.jpeg",
                "../picture/job6.jpeg"
            ]
        }
    ];

    $("#experienceList").innerHTML =
        experiences.map((experience, index) => `

            <article class="experience-item">

                <div class="experience-gallery"
                     data-gallery="${index}">

                    <div class="gallery-image"></div>

                    <div class="gallery-controls">

                        <button class="btn gallery-prev"
                                type="button"
                                aria-label="Previous photo">

                            ←

                        </button>

                        <div class="carousel-dots gallery-dots"></div>

                        <button class="btn gallery-next"
                                type="button"
                                aria-label="Next photo">

                            →

                        </button>

                    </div>

                </div>

                <div class="experience-info">

                    <span class="eyebrow">
                        EXPERIENCE ${formatNumber(index + 1)}
                    </span>

                    <h3>${experience.name}</h3>

                    <p>${experience.description}</p>

                    <div class="tags">

                        ${experience.tags.map(tag => `

                            <span class="tag">
                                ${tag}
                            </span>

                        `).join("")}

                    </div>

                </div>

            </article>

        `).join("");


    /* ========================================
       13. EXPERIENCE PHOTO CAROUSELS
    ======================================== */

    $$(".experience-gallery").forEach(gallery => {

        const index =
            Number(gallery.dataset.gallery);

        const experience =
            experiences[index];

        let photoIndex = 0;
        let timer;

        function renderPhoto() {

            const imageContainer =
                $(".gallery-image", gallery);

            renderImage(
                imageContainer,
                experience.photos[photoIndex],
                experience.name,
                `Photo ${photoIndex + 1}`
            );

            const counter =
                document.createElement("span");

            counter.className =
                "gallery-counter";

            counter.textContent =
                `${formatNumber(photoIndex + 1)} / ` +
                `${formatNumber(experience.photos.length)}`;

            imageContainer.append(counter);

            $(".gallery-dots", gallery).innerHTML =
                experience.photos.map((_, i) => `

                    <button type="button"

                            class="carousel-dot ${
                                i === photoIndex
                                    ? "active"
                                    : ""
                            }"

                            data-photo="${i}"

                            aria-label="Photo ${i + 1}"

                            aria-pressed="${i === photoIndex}">

                    </button>

                `).join("");

            $$(
                "[data-photo]",
                gallery
            ).forEach(button => {

                button.addEventListener("click", () => {

                    photoIndex =
                        Number(button.dataset.photo);

                    renderPhoto();

                    restartTimer();
                });
            });
        }

        function movePhoto(direction) {

            const total =
                experience.photos.length;

            photoIndex =
                (
                    photoIndex +
                    direction +
                    total
                ) % total;

            renderPhoto();
        }

        function restartTimer() {

            clearInterval(timer);

            if (!reducedMotion) {

                timer = setInterval(() => {

                    if (!document.hidden) {
                        movePhoto(1);
                    }

                }, 3000);
            }
        }

        $(".gallery-prev", gallery)
            .addEventListener("click", () => {

                movePhoto(-1);

                restartTimer();
            });

        $(".gallery-next", gallery)
            .addEventListener("click", () => {

                movePhoto(1);

                restartTimer();
            });

        renderPhoto();

        restartTimer();
    });


    /* ========================================
       14. DOCUMENTS
    ======================================== */

    const documents = [
        {
            name: "SPM Results",
            type: "Academic Record",
            file: "../pdf/Spm.pdf"
        },
        {
            name: "Foundation Transcript",
            type: "Academic Record",
            file: "../pdf/Result.pdf"
        },
        {
            name: "Secondary School Finished",
            type: "Academic Record",
            file: "../pdf/SMK.pdf"
        },
        {
            name: "ACE Scholarship 2026",
            type: "Scholarship",
            file: "../pdf/ace.pdf"
        },
        {
            name: "Jeffrey Cheah Entrance Scholarship 2025",
            type: "Scholarship",
            file: "../pdf/Entrance.pdf"
        },
        {
            name: "Club (SUCCS) Comittee 2026",
            type: "Certificate",
            file: "../pdf/Comittee certificate.pdf"
        },
        {
            name: "Academic Excellence 2024",
            type: "Certificate",
            file: "../pdf/Sijil.pdf"
        }
    ];

    $("#documentList").innerHTML =
        documents.map((document, index) => `

            <div class="document-row">

                <span class="document-number">
                    ${formatNumber(index + 1)}
                </span>

                <div class="document-info">

                    <h3>${document.name}</h3>

                    <p>${document.type}</p>

                </div>

                <span class="pdf-label">
                    PDF
                </span>

                <a href="${document.file}"
                   class="btn"
                   target="_blank"
                   rel="noopener">

                    View ↗

                </a>

            </div>

        `).join("");


    /* ========================================
       15. COPY EMAIL
    ======================================== */

    const copyEmailButton = $("#copyEmail");

    let copyResetTimer;

    copyEmailButton.addEventListener(
        "click",
        async () => {

            try {

                await navigator.clipboard.writeText(
                    EMAIL
                );

                copyEmailButton.textContent =
                    "✓ Copied!";

                showToast(
                    "Email address copied."
                );

                clearTimeout(copyResetTimer);

                copyResetTimer = setTimeout(() => {

                    copyEmailButton.textContent =
                        "Copy Email";

                }, 2000);

            } catch {

                showToast(`Email: ${EMAIL}`);
            }
        }
    );


    /* ========================================
       16. LINKEDIN
    ======================================== */

    const linkedinLink = $("#linkedinLink");

    if (LINKEDIN_URL) {

        linkedinLink.href = LINKEDIN_URL;

    } else {

        linkedinLink.setAttribute(
            "role",
            "button"
        );

        linkedinLink.tabIndex = 0;

        function missingLinkedIn(event) {

            event.preventDefault();

            showToast(
                "LinkedIn profile URL has not been added yet."
            );
        }

        linkedinLink.addEventListener(
            "click",
            missingLinkedIn
        );

        linkedinLink.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    missingLinkedIn(event);
                }
            }
        );
    }


    /* ========================================
       17. CONTACT FORM
    ======================================== */

    $("#contactForm").addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const form = event.currentTarget;

            if (!form.reportValidity()) return;

            const data = new FormData(form);

            const name =
                String(data.get("name")).trim();

            const email =
                String(data.get("email")).trim();

            const message =
                String(data.get("message")).trim();

            const phoneNumber =
                String(data.get("phone")).trim();

            const country =
                data.get("country");

            if (!name || !message) {

                showToast(
                    "Please complete the required fields."
                );

                return;
            }

            const phone = phoneNumber
                ? `${country} ${phoneNumber.replace(/^0/, "")}`
                : "Not provided";

            const subject =
                `Portfolio enquiry — ${name}`;

            const body = [
                "Hello Ee Pei Tong,",
                "",
                message,
                "",
                "Sender details:",
                `Name: ${name}`,
                `Email: ${email}`,
                `Phone: ${phone}`
            ].join("\n");

            const mailto =
                `mailto:${EMAIL}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;

            window.location.href = mailto;

            showToast(
                "Please review and send your message " +
                "in your email application."
            );
        }
    );


    /* ========================================
       18. BACK TO TOP
    ======================================== */

    $("#backToTop").addEventListener("click", () => {

        window.scrollTo({
            top: 0,

            behavior:
                reducedMotion
                    ? "auto"
                    : "smooth"
        });
    });

});
