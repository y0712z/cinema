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
    const EMAIL = $(".contact-field a[href^='mailto:']").getAttribute("href").slice(7);
    // Add your actual LinkedIn profile URL here.
    const LINKEDIN_URL = $("#linkedinLink").getAttribute("href");
    const THEME_KEY = "theme";
    const formatNumber = number =>
        String(number).padStart(2, "0");

    // 01. DARK / LIGHT MODE SYNC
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
        const selectedTheme = theme === "light" ? "light" : "dark";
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
        const nextTheme = root.dataset.theme === "dark"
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

    // 02. TOAST MESSAGE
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

    // 03. HEADER & SCROLL PROGRESS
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
        const headerObserver = new ResizeObserver(updateHeaderHeight);
        headerObserver.observe(header);
    }
    let activeSection = "";
    function updateScroll() {
        const scrollTop = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight -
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
            const top = section.getBoundingClientRect().top;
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
                const isActive = link.getAttribute("href") ===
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

    // 04. HOME BACKGROUND & PORTRAIT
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
                const rect = hero.getBoundingClientRect();
                const x = (event.clientX - rect.left) /
                    rect.width * 100;
                const y = (event.clientY - rect.top) /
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
    const portraitFallback = $(".portrait-fallback");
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

    // 05. SCROLL REVEAL & NUMBER COUNTER
    function animateCounter(element) {
        if (element.dataset.animated) return;
        element.dataset.animated = "true";
        const target = Number(element.dataset.count);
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
            const value = Math.floor(progress * target);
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
        const revealObserver = new IntersectionObserver(entries => {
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

    // 06. EDUCATION ACCORDION
    let printing = false;
    let openEducation = [];
    window.addEventListener("beforeprint", () => {
        if (printing) return;
        printing = true;
        openEducation = $$(".education-item[open]");
        $$(".education-item").forEach(item => item.open = true);
    });
    window.addEventListener("afterprint", () => {
        $$(".education-item").forEach(item => item.open = openEducation.includes(item));
        setTimeout(() => printing = false, 0);
    });
    const educationItems = $$(".education-item");
    educationItems.forEach(item => {
        item.addEventListener("toggle", () => {
            if (!item.open || printing) return;
            educationItems.forEach(other => {
                if (other !== item) {
                    other.open = false;
                }
            });
        });
    });

    // 07. SKILLS
    // Skills and projects: show the selected HTML panel.
    function setupTabs(buttonSelector, panelSelector) {
        const buttons = $$(buttonSelector);
        const panels = $$(panelSelector);
        buttons.forEach((button, index) => {
            button.addEventListener("click", () => {
                buttons.forEach((tab, i) => {
                    tab.classList.toggle("active", i === index);
                    tab.setAttribute("aria-pressed", String(i === index));
                    panels[i].hidden = i !== index;
                });
                // Restart the original panel animation.
                const panel = panels[index];
                panel.querySelectorAll(".fade-in, .skill-meter span").forEach(element => {
                    element.style.animation = "none";
                    void element.offsetWidth;
                    element.style.animation = "";
                });
            });
        });
    }
    setupTabs(".skill-tab", "#skillPanel > .skill-panel");
    setupTabs(".project-tab", ".project-panels > .project-showcase");

    // Language audio controls
    const languageCards = $$(".language-card");
    let activeAudio = null;
    let playbackRequest = 0;
    function updateAudioUI(card, playing) {
        const button = $(".play-button", card);
        const languageName = $("h3", card).textContent;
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
            `${playing ? "Pause" : "Play"} ${languageName}`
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
        const button = $(".play-button", card);
        audio.loop = false;
        button.addEventListener(
            "click",
            async () => {
                const request = ++playbackRequest;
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

    
    function renderImage(
        container,
        src,
        title,
        subtitle
    ) {
        container.replaceChildren();
        const image = document.createElement("img");
        image.alt = `${title} — ${subtitle}`;
        image.addEventListener("error", () => {
            if (!container.contains(image)) return;
            image.remove();
            const placeholder = document.createElement("div");
            placeholder.className =
                "image-placeholder";
            const heading = document.createElement("strong");
            heading.textContent = title;
            const description = document.createElement("small");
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


    // Experience photo carousel
    $$(".experience-gallery").forEach(gallery => {
        const photos = $$(".gallery-photos img", gallery);
        const title = $("h3", gallery.closest(".experience-item")).textContent;
        let photoIndex = 0;
        let timer;
        function renderPhoto() {
            const imageContainer = $(".gallery-image", gallery);
            renderImage(
                imageContainer,
                photos[photoIndex].getAttribute("src"),
                title,
                `Photo ${photoIndex + 1}`
            );
            const counter = document.createElement("span");
            counter.className =
                "gallery-counter";
            counter.textContent =
                `${formatNumber(photoIndex + 1)} / ` +
                `${formatNumber(photos.length)}`;
            imageContainer.append(counter);
            $(".gallery-dots", gallery).innerHTML =
                photos.map((_, i) => `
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
            const total = photos.length;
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

    // Document filter
    const documentFilterButtons = document.querySelectorAll(".document-filter button");
    const documentRows = document.querySelectorAll(".document-row");

    documentFilterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const category = button.dataset.filter;

            // Update active button
            documentFilterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            // Filter documents
            documentRows.forEach(row => {
                if (category === "all" || row.dataset.category === category) {
                    row.hidden = false;
                } else {
                    row.hidden = true;
                }
            });
        });
    });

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

    // 16. LINKEDIN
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

    // 17. CONTACT FORM
    $("#contactForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();
            const form = event.currentTarget;
            if (!form.reportValidity()) return;
            const data = new FormData(form);
            const name = String(data.get("name")).trim();
            const email = String(data.get("email")).trim();
            const message = String(data.get("message")).trim();
            const phoneNumber = String(data.get("phone")).trim();
            const country = data.get("country");
            if (!name || !message) {
                showToast(
                    "Please complete the required fields."
                );
                return;
            }
            const phone = phoneNumber
                ? `${country} ${phoneNumber.replace(/^0/, "")}`
                : "Not provided";
            const subject = `Portfolio enquiry — ${name}`;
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
            const mailto = `mailto:${EMAIL}` +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            showToast(
                "Please review and send your message " +
                "in your email application."
            );
        }
    );

    // 18. BACK TO TOP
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
