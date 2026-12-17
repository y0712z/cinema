document.addEventListener("DOMContentLoaded", function () {
    // THEME TOGGLE
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        if (themeIcon) {
            themeIcon.textContent = theme === "light" ? "☾" : "☼";
        }
    }
    let savedTheme = "dark";
    try {
        savedTheme = localStorage.getItem("portfolioTheme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }
    setTheme(savedTheme);
    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            setTheme(nextTheme);
            try {
                localStorage.setItem("portfolioTheme", nextTheme);
            } catch (error) {
                // The theme still works if browser storage is unavailable.
            }
        });
    }
    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.textContent = isOpen ? "×" : "☰";
        });
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";
            });
        });
    }
    // TYPING EFFECT
    const typingText = document.getElementById("typingText");
    if (typingText) {
        const phrases = ["creativity and computers",
        "technology and design",
        "turning ideas into reality"];
        let phraseIndex = 0;
        let letterIndex = phrases[0].length;
        let deleting = true;
        function typeWords() {
            const currentPhrase = phrases[phraseIndex];
            if (deleting) {
                letterIndex--;
                typingText.textContent = currentPhrase.substring(0, letterIndex);
                if (letterIndex <= 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                    setTimeout(typeWords, 350);
                    return;
                }
            } else {
                const nextPhrase = phrases[phraseIndex];
                letterIndex++;
                typingText.textContent = nextPhrase.substring(0, letterIndex);
                if (letterIndex >= nextPhrase.length) {
                    deleting = true;
                    setTimeout(typeWords, 1700);
                    return;
                }
            }
            setTimeout(typeWords, deleting ? 45 : 75);
        }
        setTimeout(typeWords, 1800);
    }
    // SKILL EXPLORER
    const skillInformation = {
        html: {
            title: "HTML & CSS",
            symbol: "〈/〉",
            level: "Developing",
            width: "75%",
            description: "Creating and styling web pages with structure, layout, colour and responsive design.",
            note: "Practising by building and refining website projects."
        },
        javascript: {
            title: "JavaScript",
            symbol: "{ }",
            level: "Learning",
            width: "55%",
            description: "Learning to make websites interactive through events, functions and dynamic page behaviour.",
            note: "Applying JavaScript to buttons, filters, forms and other website features."
        },
        python: {
            title: "Python",
            symbol: "Py",
            level: "Developing",
            width: "70%",
            description: "Writing programs using variables, conditions, loops, functions and file handling.",
            note: "Applied in MOODIFY, a music playlist manager."
        },
        java: {
            title: "Java",
            symbol: "J",
            level: "Learning",
            width: "55%",
            description: "Exploring object-oriented programming and building graphical interfaces with Java Swing.",
            note: "Applied in the QuickBite desktop application."
        },
        design: {
            title: "UI / UX & Digital Design",
            symbol: "✳",
            level: "Developing",
            width: "65%",
            description: "Exploring visual hierarchy, colour, layout and how people interact with digital products.",
            note: "Interested in combining creativity with practical, user-friendly experiences."
        }
    }
    ;
    const skillButtons = document.querySelectorAll(".skill-button");
    skillButtons.forEach(function (button, index) {
        button.addEventListener("click", function () {
            const skill = skillInformation[button.dataset.skill];
            if (!skill) return;
            skillButtons.forEach(function (item) {
                item.classList.remove("selected");
            });
            button.classList.add("selected");
            document.getElementById("skillTitle").textContent = skill.title;
            document.getElementById("skillSymbol").textContent = skill.symbol;
            document.getElementById("skillDescription").textContent = skill.description;
            document.getElementById("skillLevel").textContent = skill.level;
            document.getElementById("skillMeter").style.width = skill.width;
            document.getElementById("skillNote").textContent = skill.note;
            document.getElementById("skillNumber").textContent = String(index + 1).padStart(2, "0") + " / 05";
        });
    });
    // PROJECT FILTERS
    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCards = document.querySelectorAll(".project-card");
    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");
            const selectedFilter = button.dataset.filter;
            projectCards.forEach(function (card) {
                if (selectedFilter === "all" || card.dataset.category === selectedFilter) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }
            });
        });
    });
    // PROJECT EXPANSION
    document.querySelectorAll(".project-more").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".project-card");
            const isOpen = card.classList.toggle("expanded");
            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("span").textContent = isOpen ? "−" : "＋";
            button.firstChild.textContent = isOpen ? "Close details " : "Explore project ";
        });
    });
    // EDUCATION TIMELINE
    document.querySelectorAll(".timeline-toggle").forEach(function (button) {
        button.addEventListener("click", function () {
            const item = button.closest(".timeline-item");
            const isOpen = item.classList.toggle("open");
            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("b").textContent = isOpen ? "−" : "+";
        });
    });
    // ACTIVITY DETAILS
    document.querySelectorAll(".activity-toggle").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".activity-card");
            const isOpen = card.classList.toggle("expanded");
            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("span").textContent = isOpen ? "−" : "＋";
            button.firstChild.textContent = isOpen ? "Show less " : "More about this experience ";
        });
    });
    // SCROLL REVEAL
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }
        , {
            threshold: 0.12
        });
        revealItems.forEach(function (item) {
            revealObserver.observe(item);
        });
    } else {
        revealItems.forEach(function (item) {
            item.classList.add("visible");
        });
    }
    // COUNTER ANIMATION
    const counters = document.querySelectorAll(".counter");
    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = Number(counter.dataset.target);
                    let current = 0;
                    const step = Math.max(1, Math.ceil(target / 35));
                    const timer = setInterval(function () {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = current;
                    }
                    , 35);
                    observer.unobserve(counter);
                }
            });
        }
        , {
            threshold: 0.5
        });
        counters.forEach(function (counter) {
            counterObserver.observe(counter);
        });
    } else {
        counters.forEach(function (counter) {
            counter.textContent = counter.dataset.target;
        });
    }
    // SCROLL PROGRESS, ACTIVE NAV AND BACK TO TOP
    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-link");
    function updateScrollElements() {
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = progress + "%";
        if (backToTop) backToTop.classList.toggle("show", window.scrollY > 500);
        let currentSection = "home";
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.id;
            }
        });
        navigationLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
        });
    }
    window.addEventListener("scroll", updateScrollElements);
    updateScrollElements();
    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0, behavior: "smooth"
            });
        });
    }
    // COPY EMAIL
    const copyEmail = document.getElementById("copyEmail");
    const emailAddress = document.getElementById("emailAddress");
    if (copyEmail && emailAddress) {
        copyEmail.addEventListener("click", async function () {
            const email = emailAddress.textContent.trim();
            try {
                await navigator.clipboard.writeText(email);
                copyEmail.textContent = "Copied ✓";
            } catch (error) {
                copyEmail.textContent = email;
            }
            setTimeout(function () {
                copyEmail.textContent = "Copy ↗";
            }
            , 1800);
        });
    }
    // CONTACT FORM — OPENS THE VISITOR'S EMAIL APPLICATION
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("senderName").value.trim();
            const senderEmail = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();
            const recipient = emailAddress ? emailAddress.textContent.trim() : "your.email@example.com";
            const subject = encodeURIComponent("Portfolio enquiry from " + name);
            const body = encodeURIComponent( "Name: " + name + "\nEmail: " + senderEmail + "\n\n" + message);
            window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
        });
    }
    // FOOTER YEAR
    const currentYear = document.getElementById("currentYear");
    if (currentYear) currentYear.textContent = new Date().getFullYear();
});
