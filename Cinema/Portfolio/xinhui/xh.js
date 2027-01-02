
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // THEME TOGGLE — SYNC WITH TEAM PAGE
    // ==========================================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    function setTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (themeIcon) {
            themeIcon.textContent = theme === "light" ? "☾" : "☼";
        }

    }

    // Load previously selected theme
    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    setTheme(savedTheme);

    // Switch themes when clicked
    if (themeToggle) {

        themeToggle.addEventListener("click", function () {

            const currentTheme = document.documentElement.getAttribute("data-theme");

            const nextTheme = currentTheme === "light" ? "dark" : "light";

            setTheme(nextTheme);

            try {
                localStorage.setItem("theme", nextTheme);
            } catch (error) {
                // Theme still works if browser storage is unavailable.
            }

        });

    }

    // Listen for theme changes from the Team page
    window.addEventListener("storage", function (event) {

        if (event.key === "theme" && event.newValue) {
            setTheme(event.newValue);
        }

    });

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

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


    // ==========================================
    // TYPING EFFECT
    // ==========================================

    const typingText = document.getElementById("typingText");

    if (typingText) {

        const phrases = [
            "creativity and computers",
            "technology and design",
            "turning ideas into reality"
        ];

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


    // ==========================================
    // SKILL EXPLORER
    // ==========================================

    const skillInformation = {

        programming: {
            title: "Programming & Web Development",
            category: "TECHNICAL FOUNDATION",
            symbol: "</>",
            description: "Building digital experiences through programming, web technologies and problem-solving.",
            note: "Applied through academic work and projects such as Lumière Cinema, MOODIFY and QuickBite.",
            skills: [
                "Python",
                "Java",
                "JavaScript",
                "HTML",
                "CSS",
                "PHP"
            ]
        },

        tools: {
            title: "Development Tools",
            category: "BUILDING & DEVELOPING",
            symbol: "{ }",
            description: "Using development environments and platforms to write code, manage projects and work with data.",
            note: "Tools used throughout my programming and web development projects.",
            skills: [
                "Visual Studio Code",
                "Git",
                "GitHub",
                "MySQL"
            ]
        },

        creative: {
            title: "Design & Creative Software",
            category: "CREATIVE EXPLORATION",
            symbol: "✳",
            description: "Exploring visual design, digital illustration and 3D modelling while combining creativity with technology.",
            note: "Interested in creating visually engaging and user-friendly digital experiences.",
            skills: [
                "Blender",
                "Clip Studio Paint",
                "Adobe Creative Cloud",
                "UI / UX Design",
                "3D Modelling",
                "Digital Illustration"
            ]
        },

        communication: {
            title: "Communication & Collaboration",
            category: "WORKING WITH PEOPLE",
            symbol: "◎",
            description: "Sharing ideas, communicating clearly and contributing effectively when working with others.",
            note: "Developed through academic presentations, group projects and collaborative activities.",
            skills: [
                "Communication",
                "Teamwork",
                "Presentation",
                "Collaboration",
                "Adaptability"
            ]
        },

        strengths: {
            title: "Personal Strengths",
            category: "HOW I APPROACH CHALLENGES",
            symbol: "✧",
            description: "Approaching challenges with curiosity, creative thinking and a willingness to learn and improve.",
            note: "I value continuous learning and paying attention to the details that make a difference.",
            skills: [
                "Creative Thinking",
                "Problem Solving",
                "Time Management",
                "Attention to Detail"
            ]
        }

    };

    const skillButtons = document.querySelectorAll(".skill-button");
    const skillContent = document.getElementById("skillDisplayContent");

    const skillSymbol = document.getElementById("skillSymbol");
    const skillCategory = document.getElementById("skillCategory");
    const skillTitle = document.getElementById("skillTitle");
    const skillDescription = document.getElementById("skillDescription");
    const skillTags = document.getElementById("skillTags");
    const skillNote = document.getElementById("skillNote");
    const skillNumber = document.getElementById("skillNumber");

    skillButtons.forEach(function (button, index) {

        button.addEventListener("click", function () {

            const skill = skillInformation[button.dataset.skill];

            if (!skill) return;

            // Update selected category
            skillButtons.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            // Update skill spotlight
            if (skillSymbol) {
                skillSymbol.textContent = skill.symbol;
            }

            if (skillCategory) {
                skillCategory.textContent = skill.category;
            }

            if (skillTitle) {
                skillTitle.textContent = skill.title;
            }

            if (skillDescription) {
                skillDescription.textContent = skill.description;
            }

            if (skillNote) {
                skillNote.textContent = skill.note;
            }

            if (skillNumber) {
                skillNumber.textContent =
                    String(index + 1).padStart(2, "0") + " / 05";
            }

            // Update skill tags
            if (skillTags) {

                skillTags.innerHTML = "";

                skill.skills.forEach(function (item) {

                    const tag = document.createElement("span");

                    tag.textContent = item;

                    skillTags.appendChild(tag);

                });

                // Update displayed tag count
                const tagCount = document.querySelector(
                    ".skill-tags-heading span:last-child"
                );

                if (tagCount) {
                    tagCount.textContent =
                        "01 — " + String(skill.skills.length).padStart(2, "0");
                }

            }

            // Replay spotlight entrance animation
            if (skillContent) {

                skillContent.style.animation = "none";

                void skillContent.offsetWidth;

                skillContent.style.animation = "";

            }

        });

    });


    // ==========================================
    // PROJECT FILTERS
    // ==========================================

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

                if (
                    selectedFilter === "all" ||
                    card.dataset.category === selectedFilter
                ) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }

            });

        });

    });


    // ==========================================
    // PROJECT EXPANSION
    // ==========================================

    document.querySelectorAll(".project-more").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".project-card");

            if (!card) return;

            const isOpen = card.classList.toggle("expanded");

            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("span").textContent = isOpen ? "−" : "＋";
            button.firstChild.textContent = isOpen ? "Close details " : "Explore project ";

        });

    });


    // ==========================================
    // EDUCATION TIMELINE
    // ==========================================

    document.querySelectorAll(".timeline-toggle").forEach(function (button) {

        button.addEventListener("click", function () {

            const item = button.closest(".timeline-item");

            if (!item) return;

            const isOpen = item.classList.toggle("open");

            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("b").textContent = isOpen ? "−" : "+";

        });

    });


    // ==========================================
    // ACTIVITY DETAILS
    // ==========================================

    document.querySelectorAll(".activity-toggle").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".activity-card");

            if (!card) return;

            const isOpen = card.classList.toggle("expanded");

            button.setAttribute("aria-expanded", isOpen);
            button.querySelector("span").textContent = isOpen ? "−" : "＋";
            button.firstChild.textContent = isOpen
                ? "Show less "
                : "More about this experience ";

        });

    });


    // ==========================================
    // SCROLL REVEAL
    // ==========================================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach(function (item) {
            revealObserver.observe(item);
        });

    } else {

        revealItems.forEach(function (item) {
            item.classList.add("visible");
        });

    }


    // ==========================================
// COUNTER ANIMATION — AUTOMATIC STATISTICS
// ==========================================

const counters = document.querySelectorAll(".counter");

counters.forEach(function (counter) {

    let target = 0;

    // Count featured projects
    if (counter.dataset.count === "projects") {

        target = document.querySelectorAll(".project-card").length;

    }

    // Count programming languages
    else if (counter.dataset.count === "programming") {

        const programmingGroup = document.querySelector(
            '[data-count-group="programming"]'
        );

        if (programmingGroup) {
            target = programmingGroup.querySelectorAll(":scope > span").length;
        }

    }

    // Count spoken languages
    else if (counter.dataset.count === "languages") {

        target = document.querySelectorAll("#languages .language-card").length;

    }

    // Store the calculated number
    counter.dataset.target = target;

    // Animate the counter when it becomes visible
    function startCounter() {

        let current = 0;

        const duration = 2000; // Total animation time (2 seconds)
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            let progress = elapsed / duration;

            if (progress > 1) {
                progress = 1;
            }

            // Ease-out effect: fast at the beginning, slower at the end
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            current = Math.round(target * easedProgress);

            counter.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }

        }

        requestAnimationFrame(updateCounter);

    }

    // Start counting when the statistic enters the screen
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                if (target > 0) {
                    startCounter();
                } else {
                    counter.textContent = 0;
                }

                observer.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });

    observer.observe(counter);

});

    // ==========================================
    // SCROLL PROGRESS, ACTIVE NAV AND BACK TO TOP
    // ==========================================

    const scrollProgress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function updateScrollElements() {

        const scrollableHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        if (scrollProgress) {
            scrollProgress.style.width = progress + "%";
        }

        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 500);
        }

        let currentSection = "home";

        sections.forEach(function (section) {

            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.id;
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );

        });

    }

    window.addEventListener("scroll", updateScrollElements);

    updateScrollElements();

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ==========================================
    // COPY EMAIL
    // ==========================================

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
            }, 1800);

        });

    }


    // ==========================================
    // CONTACT FORM
    // OPENS THE VISITOR'S EMAIL APPLICATION
    // ==========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("senderName").value.trim();
            const senderEmail = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();

            const recipient = emailAddress
                ? emailAddress.textContent.trim()
                : "your.email@example.com";

            const subject = encodeURIComponent("Portfolio enquiry from " + name);

            const body = encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + senderEmail +
                "\n\n" + message
            );

            window.location.href =
                "mailto:" + recipient +
                "?subject=" + subject +
                "&body=" + body;

        });

    }


    // ==========================================
    // FOOTER YEAR
    // ==========================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});


// ==========================================
// PHOTO VIEWER, POP-UPS AND INTERACTIONS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const viewer = document.getElementById("viewer");
    const viewerBody = document.getElementById("viewerBody");

    // Show photos and PDFs from the "files" folder
    function showFiles(list) {

        if (!viewer || !viewerBody) return;

        viewerBody.innerHTML = "";

        list.split(",").forEach(function (name) {

            const path = "files/" + name.trim();

            const isPdf = path.toLowerCase().endsWith(".pdf");

            const item = document.createElement(isPdf ? "iframe" : "img");

            item.src = isPdf ? path + "#toolbar=0&navpanes=0&view=Fit" : path;
            item.title = name;

            if (!isPdf) {

                item.alt = name;

                item.onerror = function () {
                    item.replaceWith("Not found: " + path + " ");
                };

            }

            viewerBody.appendChild(item);

        });

        let download = viewer.querySelector(".download-btn");
        if (!download) {
            download = document.createElement("button");
            download.type = "button";
            download.className = "view-btn download-btn";
            download.textContent = "Download ⬇";
                viewer.insertBefore(download, viewerBody);
        }

        download.onclick = function () {
            list.split(",").forEach(function (name) {
                const link = document.createElement("a");
                link.href = "files/" + name.trim();
                link.download = name.trim().split("/").pop();
                link.click();
            });
        };

        if (typeof viewer.showModal === "function") {
            viewer.showModal();
        }

    }


    // All pop-up buttons
    document.addEventListener("click", function (e) {

        const files = e.target.closest("[data-files]");
        const open = e.target.closest("[data-open]");
        const close = e.target.closest("[data-close]");
        const clickedDialog = e.target.matches("dialog") ? e.target : null;

        if (files) {
            showFiles(files.dataset.files);
        }

        if (open) {

            const dialog = document.getElementById(open.dataset.open);

            if (dialog && typeof dialog.showModal === "function") {
                dialog.showModal();
            }

        }

        if (close) {

            const dialog = close.closest("dialog");

            if (dialog) {
                dialog.close();
            }

        }

        if (clickedDialog) {
            clickedDialog.close();
        }

    });


    // Print the real numbers, not 0
    window.addEventListener("beforeprint", function () {

        document.querySelectorAll(".counter").forEach(function (c) {
            c.textContent = c.dataset.target;
        });

    });


    // Escape closes the mobile menu
    document.addEventListener("keydown", function (e) {

        const navLinks = document.getElementById("navLinks");
        const menuToggle = document.getElementById("menuToggle");

        if (
            e.key === "Escape" &&
            navLinks &&
            menuToggle &&
            navLinks.classList.contains("open")
        ) {
            menuToggle.click();
        }

    });


    // Card spotlight
    document.querySelectorAll(
        ".project-card, .activity-card, .language-card, .skill-display, .explore-card"
    ).forEach(function (card) {

        card.addEventListener("pointermove", function (e) {

            const box = card.getBoundingClientRect();

            card.style.setProperty("--mx", e.clientX - box.left + "px");
            card.style.setProperty("--my", e.clientY - box.top + "px");

        });

    });


    // Respect reduced motion settings
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }


    // Photo tilts towards the mouse
    const visual = document.querySelector(".hero-visual");
    const frame = document.querySelector(".profile-frame");

    if (visual && frame) {

        visual.addEventListener("pointermove", function (e) {

            const box = visual.getBoundingClientRect();

            const x = (e.clientX - box.left) / box.width - 0.5;
            const y = (e.clientY - box.top) / box.height - 0.5;

            frame.style.transform =
                "perspective(800px) rotateY(" + x * 14 +
                "deg) rotateX(" + -y * 14 + "deg)";

        });

        visual.addEventListener("pointerleave", function () {
            frame.style.transform = "";
        });

    }


    // Sparkles on click
    document.addEventListener("click", function (e) {

        if (!e.clientX) return;

        for (let i = 0; i < 6; i++) {

            const star = document.createElement("span");

            star.textContent = "✦";

            star.style.cssText =
                "position:fixed;" +
                "pointer-events:none;" +
                "z-index:2000;" +
                "color:var(--gold);" +
                "left:" + e.clientX + "px;" +
                "top:" + e.clientY + "px";

            document.body.appendChild(star);

            const angle = (Math.PI * 2 * i) / 6;

            star.animate(
                [
                    { opacity: 1 },
                    {
                        opacity: 0,
                        transform:
                            "translate(" +
                            Math.cos(angle) * 40 + "px," +
                            Math.sin(angle) * 40 + "px)"
                    }
                ],
                600
            ).onfinish = function () {
                star.remove();
            };

        }

    });

});
