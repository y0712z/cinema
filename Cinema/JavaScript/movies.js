var currentMovieTab = "now";
var currentMovieType = "all";
var selectedLanguages = [];
var selectedAges = [];
var selectedGenres = [];
var filterSort = "rating";
var searchKeyword = "";

// 1. Movie page variables and hall filtering

// Filter halls
var hallMovies = {
    Dolby: [
        "Mikael: Pemburu Dua Alam", "Clayface", "Dear You", "Hi, Mom", "My Love", "Sunshine Women's Choir", "Obsession", "Toy Story 5"
        ,"Moana 2", "Inside Out 2", "Minions & Monsters",  "Spider-Man: Brand New Day", "Avengers: Infinity War", "Resident Evil", "Mission: Impossible-Dead Reckoning"
        ,"Annabelle", "The Odyssey"
    ],
    Junior: [
        "Inside Out 2", "Minions & Monsters", "Moana 2", "Toy Story 5"
    ],
    IMAX: [
        "Spider-Man: Brand New Day", "Avengers: Infinity War", "The Shadow's Edge", "Obsession", "Clayface", "Annabelle", "The Odyssey"
    ],
    ScreenX: [
        "Resident Evil", "Mission: Impossible-Dead Reckoning", "Obsession", "Clayface","Moana 2", "The Shadow's Edge", "Annabelle", "The Odyssey", "Spider-Man: Brand New Day"
    ]
};

var currentHall = "All";
var hallParam = new URLSearchParams(window.location.search).get("hall");

if (hallParam && hallMovies[hallParam]) {
    currentHall = hallParam;
}

function inHall(movie) {
    if (currentHall == "All") {
        return true;
    } else {
        return hallMovies[currentHall].indexOf(movie.name) != -1;
    }
}

// 2. Now Showing movie data

// Movie List
var nowshowing = [

    // 1. Spider-Man: Brand New Day
    {
        name: "Spider-Man: Brand New Day",
        type: "Action",
        duration: "2h 25m",
        language: "English",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/spiderman_poster.jpg",
        status: "nowshowing",

        trailer: "../Videos/spiderman.mp4",
        
        synopsisMobile: "Peter Parker faces new enemies while fighting to protect the city he loves.",

        synopsisTablet: "Peter Parker returns to face a new chapter in his life as Spider-Man. With new enemies threatening New York City, he must use his courage, intelligence and determination to protect the people around him. As unexpected challenges arise, Peter struggles to balance his responsibilities as a hero with the personal sacrifices that come with being Spider-Man."
    },

    // 2. Avengers: Infinity War
    {
        name: "Avengers: Infinity War",
        type: "Action",
        duration: "2h 45m",
        language: "English",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/avengers.jpg",
        status: "nowshowing",

        trailer: "../Videos/avengers.mp4",

        synopsisMobile: "The Avengers unite to stop Thanos from destroying the universe and must risk everything to defeat him.",

        synopsisTablet: "The Avengers and their allies face their greatest challenge yet when the powerful Thanos begins collecting the Infinity Stones. With the fate of the universe at stake, heroes from different corners of the galaxy must work together to stop his devastating plan. As the threat grows stronger, they are forced to make difficult sacrifices in a battle that could change everything."
    },

    // 3. Mikael: Pemburu Dua Alam
    {
        name: "Mikael: Pemburu Dua Alam",
        type: "Action",
        duration: "2h",
        language: "Malay",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/mikael.jpg",
        status: "nowshowing",

        trailer: "../Videos/mikael.webm",

        synopsisMobile: "Mikael investigates a mysterious murder and battles supernatural forces to protect the human world.",

        synopsisTablet: "Mikael finds himself drawn into a mysterious murder investigation that reveals the existence of dangerous supernatural forces. As he uncovers secrets connecting the human world with another mysterious realm, he faces powerful enemies and unexpected dangers. Determined to protect humanity, Mikael must rely on his courage and investigative skills to confront the darkness threatening both worlds."
    },

    // 4. Mission: Impossible - Dead Reckoning
    {
        name: "Mission: Impossible-Dead Reckoning",
        type: "Action",
        duration: "2h 43m",
        language: "English",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        rating: "4.9",
        image: "../Images/Movies/now_showing/mission_impossible_poster.jpg",
        status: "nowshowing",

        trailer: "../Videos/mission.mp4",

        synopsisMobile: "Ethan Hunt races against time to stop a powerful AI from threatening humanity.",

        synopsisTablet: "Ethan Hunt and his IMF team embark on a dangerous mission to stop a powerful artificial intelligence known as the Entity from falling into the wrong hands. As the threat spreads across the world, Ethan faces impossible decisions, unexpected enemies and dangerous challenges. With the future of humanity at stake, he must risk everything to prevent a global catastrophe."
    },

    // 5. The Shadow's Edge
    {
        name: "The Shadow's Edge",
        type: "Thriller",
        duration: "2h 21m",
        language: "Mandarin",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/shadow_edge.jpg",
        status: "nowshowing",

        trailer: "../Videos/shadow.mp4",
        
        synopsisMobile: "A skilled detective teams up with a retired tracker to hunt down a dangerous criminal gang.",

        synopsisTablet: "When a dangerous criminal gang uses advanced technology and clever deception to evade the authorities, a skilled detective seeks help from a retired tracking expert. Together, they begin a challenging investigation to uncover the criminals' identities and movements. As the pursuit becomes increasingly dangerous, both men must rely on their experience, intelligence and instincts to bring the gang to justice."
    },

    // 6. Resident Evil
    {
        name: "Resident Evil",
        type: "Thriller",
        duration: "1h 34m",
        language: "English",
        age: "../Images/Logo and Icon/age_18.png",
        ageRating: "18",
        image: "../Images/Movies/now_showing/resident_evil_poster.jpg",
        status: "nowshowing",

        trailer: "../Videos/re.webm",

        synopsisMobile: "A deadly virus outbreak unleashes terrifying creatures, forcing survivors to fight for their lives.",

        synopsisTablet: "A mysterious biological outbreak spreads rapidly, transforming ordinary people into terrifying creatures and plunging the world into chaos. As the infection threatens everyone in its path, a group of survivors struggles to find safety while facing increasingly dangerous threats. With limited resources and danger surrounding them, they must fight to stay alive and uncover the truth behind the deadly virus."
    },

    // 7. Inside Out 2
    {
        name: "Inside Out 2",
        type: "Animation",
        duration: "1h 36m",
        language: "English",
        age: "../Images/Logo and Icon/age_u.png",
        ageRating: "U",
        image: "../Images/Movies/now_showing/inside_out.jpg",
        status: "nowshowing",

        trailer: "../Videos/inside.mp4",

        synopsisMobile: "Joy and the other emotions face new challenges as Riley experiences unexpected changes during her teenage years.",

        synopsisTablet: "As Riley enters her teenage years, her mind begins to experience unexpected changes that bring several new emotions into her headquarters. Joy, Sadness, Anger, Fear and Disgust struggle to adjust as Anxiety and other unfamiliar feelings arrive. With Riley facing new friendships, challenges and experiences, the emotions must learn to work together and understand what growing up truly means."
    },

    // 8. Minions & Monsters
    {
        name: "Minions & Monsters",
        type: "Animation",
        duration: "1h 29m",
        language: "English",
        age: "../Images/Logo and Icon/age_u.png",
        ageRating: "U",
        image: "../Images/Movies/now_showing/minions.jpg",
        status: "nowshowing",

        trailer: "../Videos/minions.mp4",

        synopsisMobile: "The Minions become Hollywood stars but accidentally unleash monsters, forcing them to work together to save the world.",

        synopsisTablet: "The mischievous Minions finally find themselves enjoying the excitement of Hollywood and the dream of becoming movie stars. However, their latest adventure takes an unexpected turn when they accidentally unleash terrifying monsters into the world. With chaos spreading everywhere, the Minions must put aside their usual mischief and work together to stop the creatures before everything falls apart."
    },

    // 9. Moana 2
    {
        name: "Moana 2",
        type: "Animation",
        duration: "1h 40m",
        language: "English",
        age: "../Images/Logo and Icon/age_u.png",
        ageRating: "U",
        image: "../Images/Movies/now_showing/moana.jpg",
        status: "nowshowing",

        trailer: "../Videos/moana.mp4",

        synopsisMobile: "Moana sets sail on a new adventure across the ocean to reunite the people of the sea.",

        synopsisTablet: "After receiving an unexpected call from her ancestors, Moana sets out on another daring journey across the vast ocean. Joined by an unlikely crew, she travels into dangerous and unfamiliar waters in search of a way to reconnect her people with others across the sea. Along the way, Moana faces new challenges, discovers hidden secrets and learns more about her responsibilities as a leader."
    },

    // 10. Toy Story 5
    {
        name: "Toy Story 5",
        type: "Animation",
        duration: "1h 42m",
        language: "English",
        age: "../Images/Logo and Icon/age_u.png",
        ageRating: "U",
        image: "../Images/Movies/now_showing/toy_story_poster.jpg",
        status: "nowshowing",

        trailer: "../Videos/toy.mp4",

        synopsisMobile: "Woody and Buzz team up to rescue a lost toy and discover the true meaning of friendship.",

        synopsisTablet: "Woody, Buzz Lightyear and their beloved friends return for another exciting adventure filled with friendship, teamwork and unexpected challenges. When a toy goes missing, the group must come together to find a way to bring everyone back safely. Along the journey, they discover that friendship means supporting one another, embracing change and remembering the special bond between toys and their owners."
    },

    // 11. Dear You
    {
        name: "Dear You",
        type: "Drama",
        duration: "1h 58m",
        language: "Mandarin",
        age: "../Images/Logo and Icon/age_u.png",
        ageRating: "U",
        image: "../Images/Movies/now_showing/dear_you.jpg",
        status: "nowshowing",

        trailer: "../Videos/you.webm",

        synopsisMobile: "A touching story of love and loss in modern China.",

        synopsisTablet: "Set against the backdrop of modern China, Dear You explores the complicated relationships and emotional experiences that shape people's lives. Through moments of love, loss and personal discovery, the characters learn about the importance of understanding one another and appreciating the people around them. As their lives become intertwined, they are reminded that meaningful connections can leave a lasting impact."
    },

    // 12. Hi, Mom
    {
        name: "Hi, Mom",
        type: "Drama",
        duration: "2h 8m",
        language: "Mandarin",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/hi_mom.webp",
        status: "nowshowing",

        trailer: "../Videos/hi.mkv",

        synopsisMobile: "A daughter travels back in time and discovers the sacrifices behind her mother's love.",

        synopsisTablet: "After experiencing a heartbreaking loss, a young woman unexpectedly finds herself transported back to the past, where she meets her mother as a young woman. Hoping to make her mother's life happier, she attempts to change the course of events while discovering more about her family's history. Through humorous and emotional moments, she gradually understands the sacrifices, dreams and unconditional love behind motherhood."
    },

    // 13. My Love
    {
        name: "My Love",
        type: "Drama",
        duration: "2h 25m",
        language: "Mandarin",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/my_love.webp",
        status: "nowshowing",

        trailer: "../Videos/love.mkv",

        synopsisMobile: "A passionate love story set against the backdrop of a bustling city.",

        synopsisTablet: "Set against the busy atmosphere of a bustling city, My Love follows a passionate relationship shaped by affection, ambition and unexpected challenges. As two people navigate the different stages of their lives, they experience the excitement of falling in love alongside the difficulties of maintaining a meaningful relationship. Their journey explores how time, personal growth and difficult choices can influence the meaning of true love."
    },

    // 14. Sunshine Women's Choir
    {
        name: "Sunshine Women's Choir",
        type: "Drama",
        duration: "2h 14m",
        language: "Mandarin",
        age: "../Images/Logo and Icon/age_p13.png",
        ageRating: "P13",
        image: "../Images/Movies/now_showing/sunshine_women_choir.jpg",
        status: "nowshowing",

        trailer: "../Videos/choir.webm",

        synopsisMobile: "A women's choir discovers friendship, confidence and hope through the power of singing together.",

        synopsisTablet: "A group of women from different backgrounds come together to form a choir, discovering a shared passion that brings new meaning to their lives. Despite facing personal struggles, differences and challenges along the way, they gradually develop strong friendships through music. As their voices unite, the choir becomes a source of encouragement, confidence and hope, reminding everyone that togetherness can overcome many difficulties."
    },

    // 15. Clayface
    {
        name: "Clayface",
        type: "Thriller",
        duration: "1h 50m",
        language: "English",
        age: "../Images/Logo and Icon/age_18.png",
        ageRating: "18",
        image: "../Images/Movies/now_showing/clayface.webp",
        status: "nowshowing",
        
        trailer: "../Videos/clayface.mp4",

        synopsisMobile: "A detective investigates gruesome murders linked to a mysterious figure known as Clayface.",

        synopsisTablet: "A series of disturbing murders leads a detective into a mysterious investigation surrounding a frightening figure known as Clayface. As the investigation develops, strange discoveries reveal a disturbing connection between the crimes and an unusual individual with extraordinary abilities. With danger growing and the truth becoming increasingly difficult to uncover, the detective must confront a mystery that challenges everything they understand about identity and humanity."
    },

    // 16. Obsession
    {
        name: "Obsession",
        type: "Thriller",
        duration: "1h 48m",
        language: "English",
        age: "../Images/Logo and Icon/age_18.png",
        ageRating: "18",
        image: "../Images/Movies/now_showing/obsession.jpg",
        status: "nowshowing",

        trailer: "../Videos/obsession.webm",

        synopsisMobile: "A psychological thriller exploring the dangerous consequences of desire, fixation and obsession.",

        synopsisTablet: "Obsession explores the darker side of human desire through a psychological thriller filled with tension and uncertainty. As an intense fixation begins to take control, the boundaries between passion, control and destructive behaviour become increasingly difficult to recognise. With emotions growing stronger and consequences becoming more dangerous, the story examines how an overwhelming desire can affect decisions, relationships and the lives of those involved."
    }

];

// 3. Display Now Showing movies on the homepage

function showNowshowing(type) {
    var html = "";

    for (var i = 0; i < nowshowing.length; i++) {
        var m = nowshowing [i];

        if ((type == "all" || m.type.toLowerCase() == type) && inHall(m)) {
            html += '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' +
                        '<span class="duration">' + m.type + ' · ' + m.duration + '</span>' +
                        '<span class="rating">★ ' + getMovieRating(m.name) + '</span>' +
                    '</h6>' +
                    '<div class="movie_buttons">' +
                        '<button class="book" data-index="' + i + '">' +
                            '<span class="text"><b>Book</b></span>' +
                            '<span class="icon"><img src="../Images/Logo and Icon/ticket_icon.svg"></span>' +
                        '</button>' +
                    '</div>' +
                    '</div>';
        }
    }

    document.getElementById("home-movie-list").innerHTML = html;
}

// Display shorter synopsis for phone and longer synopsis for tablet and up 
function displaySynopsis(movie) {

    document.getElementById("synopsis-tablet").textContent =
        movie.synopsisTablet;

    document.getElementById("synopsis-mobile").textContent =
        movie.synopsisMobile;

}

// 4. Now Showing category tabs

var tabs = document.querySelectorAll(".tab");

for (var i = 0; i < tabs.length; i++) {
    tabs[i].onclick = function (e) {
        e.preventDefault();

        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove("active");
        }

        this.classList.add("active");

        showNowshowing(this.dataset.filter);
    };
}

// 5. Homepage movie booking buttons

var homeMovieList = document.getElementById("home-movie-list");

if (homeMovieList) {
    homeMovieList.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;

        var movie = nowshowing[btn.dataset.index];

        if (btn.classList.contains("book")) {
            window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name);
        }
    });
}

// 6. Coming Soon movie data

var comingsoon = [
    { 
        name: "All In", 
        type: "Comedy", 
        date: "15 Jan 2027", 
        language:"Mandarin", 
        age:"../Images/Logo and Icon/age_p13.png", 
        ageRating: "P13", 
        image:"../Images/Movies/coming_soon/all_in.jpg", 
        
        synopsisMobile:"A poker champion accidentally transfers his special ability to a beginner, forcing them to team up against a powerful rival.", 
        synopsisTablet: "Poker stars Cheng Jialang and Wei Yifu face off in the championship, but when Cheng's lie-detecting ability transfers to small-time crook Huang Xiaoqi, the unlikely duo teams up for a wild adventure to outsmart Wei and claim victory.",
        
        trailer:"../Videos/allin.mkv",

        status:"comingsoon", 
        releaseDate: "2027-01-15T00:00:00+08:00"
    },

    { 
        name: "Annabelle",
        type: "Horror", 
        date: "28 Jan 2027", 
        language:"English", 
        age:"../Images/Logo and Icon/age_18.png", 
        ageRating: "18", 
        image:"../Images/Movies/coming_soon/annabelle.jpg", 

        synopsisMobile:"A supernatural horror film about a young girl who becomes the target of a malevolent spirit.", 
        synopsisTablet: "In 1967 California, doctor John Form gives his pregnant wife, Mia, a rare vintage porcelain doll for their nursery. That night, satanic cultists murder their neighbors and attack the couple, dripping blood onto the doll to summon a demon that latches onto it and begins terrorizing the family.",

        trailer:"../Videos/anabelle.webm",
        
        status:"prebook", 
        releaseDate: "2027-01-28T00:00:00+08:00"
    },

    { 
        name: "The Backrooms",
        type: "Sci-Fi", 
        date: "5 Feb 2027", 
        language:"English", 
        age:"../Images/Logo and Icon/age_p13.png", 
        ageRating: "P13", 
        image:"../Images/Movies/coming_soon/backrooms.jpg", 

        synopsisMobile:"A mind-bending sci-fi thriller set in an endless maze of yellow rooms and fluorescent lights.", 
        synopsisTablet: "Clark, a struggling architect and furniture store owner chases the source of impossible power failures when a glowing gap opens in his basement leading into a shifting, yellow-walled labyrinth that distorts memories and traps anyone who enters threatening his sanity, friends, and Mary.",
        
        trailer:"../Videos/backrooms.webm",
        
        status:"comingsoon", 
        releaseDate: "2027-02-05T00:00:00+08:00"
    },

    { 
        name: "La La Land", 
        type: "Romance", 
        date: "14 Feb 2027", 
        language:"English", 
        age:"../Images/Logo and Icon/age_p13.png", 
        ageRating: "P13", 
        image:"../Images/Movies/coming_soon/lalaland.jpg", 

        synopsisMobile:"A modern-day musical about a jazz pianist and an aspiring actress who fall in love in Los Angeles.", 
        synopsisTablet: "When Sebastian, a dedicated jazz pianist, and Mia, an aspiring actress, pursue their artistic passions in Los Angeles, their shared ambition sparks a passionate romance. However, as they find real success in their respective fields, the relentless demands of their rising careers pull them apart. Ultimately, they are torn between holding onto their love for each other and making the sacrifices required to achieve their dreams.",

        trailer:"../Videos/lalaland.webm",
        
        status:"comingsoon", 
        releaseDate: "2027-02-14T00:00:00+08:00"
    },

    { 
        name: "The Odyssey", 
        type: "Action", 
        date: "26 Feb 2027", 
        language:"English", 
        age:"../Images/Logo and Icon/age_p13.png", 
        ageRating: "P13", 
        image:"../Images/Movies/coming_soon/odyssey.jpg", 
        
        synopsisMobile:"An epic adventure film following the journey of a hero as he navigates the treacherous seas in search of his homeland.", 
        synopsisTablet: "After the Trojan War, Odysseus, king of Ithaca, faces a perilous ten-year voyage home across treacherous seas, encountering deadly threats and mythical beings like the Cyclops Polyphemus, the enchanting Sirens, and the sea nymph Calypso. While he struggles against vengeful gods to survive, he must also race against time to return to his palace, where greedy suitors are overrunning his home and pressuring his wife, Penelope, to remarry.",

        trailer:"../Videos/odyssey.webm",
        
        status:"prebook", 
        releaseDate: "2027-02-26T00:00:00+08:00"
    }
];

// 7. Display Coming Soon movies on the homepage

function showComingsoon(type) {
    var html = "";

    for (var i = 0; i < comingsoon.length; i++) {
        var m = comingsoon [i];

        if (type == "all" || m.type.toLowerCase() == type) {
            var buttonHTML = "";

            if (m.status == "comingsoon") {
                buttonHTML =
                    '<button class="remind" data-index="' + i + '">' +
                        '<span class="text"><b>Remind me</b></span>' +
                        '<span class="icon"><img src="../Images/Logo and Icon/reminder_icon.svg"></span>' +
                    '</button>';
            } else if (m.status == "prebook") {
                buttonHTML =
                    '<button class="prebook" data-index="' + i + '">' +
                        '<span class="text"><b>Prebook Now</b></span>' +
                        '<span class="icon"><img src="../Images/Logo and Icon/ticket_icon.svg"></span>' +
                    '</button>';
            }

            html +=
                '<div class="movie">' +
                    '<div class="poster"><img src="' + m.image + '" alt="' + m.name + '"></div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="type_date">' +
                        '<span class="type">' + m.type + '</span>' +
                        '<span class="date">🔔' + m.date + '</span>' +
                    '</h6>' +
                    '<div class="movie_buttons">' +
                        buttonHTML +
                    '</div>' +
                '</div>';
        }
    }

    document.getElementById("home-soon-list").innerHTML = html;
}

// 8. Homepage Remind and Prebook buttons

var homeSoonList = document.getElementById("home-soon-list");

if (homeSoonList) {
    homeSoonList.addEventListener("click", function (e) {
        var btn = e.target.closest("button");
        if (!btn) return;

        var movie = comingsoon[btn.dataset.index];
        if (!movie) return;

        // Prebook button
        if (btn.classList.contains("prebook")) {
            window.location.href =
                "booking.html?tab=coming&movie=" + encodeURIComponent(movie.name);
        }

        // Remind button
        if (btn.classList.contains("remind")) {
            setMovieReminder(movie);
        }
    });
}

// 9. Booking page Remind Me button

var actionButton = document.getElementById("button-action");

if (actionButton) {
    actionButton.addEventListener("click", function () {
        if (selectedMovie && selectedMovie.status === "comingsoon") {
            setMovieReminder(selectedMovie);
        }
    });
}

// 10. Shared reminder function

function setMovieReminder(movie) {
    var remind = JSON.parse(localStorage.getItem(userKey("remindMovies"))) || [];

    // Check whether reminder already exists
    var alreadyReminded = remind.some(function(m) {
        return m.name === movie.name;
    });

    if (alreadyReminded) {
        showPopup(
            "Already Set!",
            "You have already set a reminder for ",
            "../Images/Logo and Icon/reminder_icon.svg",
            "reminder",
            movie.name + "!"
        );

    } else {
        remind.push(movie);

        // Save reminders
        localStorage.setItem(userKey("remindMovies"), JSON.stringify(remind));

        showPopup(
            "Reminder Set!",
            "We'll remind you about ",
            "../Images/Logo and Icon/reminder_icon.svg",
            "reminder",
            movie.name + "!"
        );
    }
}

// 11. Movie category tabs

// Choose movie category
function chooseMovieTab(tab, button) {
    currentMovieTab = tab;

    var tabs = document.querySelectorAll(".movie-tab");

    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }

    if (button) {
        button.classList.add("active");
    }

    // Get movies for the selected tab
    filteredMovies = getFilteredMovies();

    if (tab === "now") {
        document.getElementById("movie-list").style.display = "grid";
        document.getElementById("soon-list").style.display = "none";
        document.getElementById("sort-rating").style.display = "inline-block";

        displayMoviePage("all");

    } else {
        document.getElementById("movie-list").style.display = "none";
        document.getElementById("soon-list").style.display = "grid";
        document.getElementById("sort-rating").style.display = "none";

        displayComingSoon("all");
    }

    updateMovieCount();
}

// Get selected tab from URL
var tabParam = new URLSearchParams(window.location.search).get("tab");

if (tabParam === "coming") {
    currentMovieTab = "coming";
} else {
    currentMovieTab = "now";
}

// 12. Display Now Showing movies on the movie page

function displayMoviePage(type) {
    currentMovieType = type;

    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if (type == "all" || m.type.toLowerCase() == type) {
            html += '<div id="moviepage" class="movie" data-index="' + nowshowing.indexOf(m) + '">' +
                    '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' +
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="duration_rating">' +
                        '<span class="duration">' + m.type + '<br>' + m.language + ' · ' + m.duration + '</span>' +
                        '<span class="rating">★ ' + getMovieRating(m.name) + '</span>' +
                    '</h6>' +
                    '</div>';
        }
    }

    document.getElementById("movie-list");

    if (movieList) {
        movieList.innerHTML = html;
    }
}

// 13. Display Coming Soon movies on the movie page

function displayComingSoon(type) {
    var html = "";

    for (var i = 0; i < filteredMovies.length; i++) {
        var m = filteredMovies [i];

        if (type === "all" || m.type.toLowerCase() === type) {
            html += '<div id="moviepage" class="movie" data-index="' + comingsoon.indexOf(m) + '">' +
                    '<div class="poster">' +
                        '<img src="' + m.image + '" alt="' + m.name + '">' +
                        '<img class="age_icon" src="' + m.age + '" alt="' + m.ageRating + '">' +
                    '</div>' +
                    '<h5>' + m.name + '</h5>' +
                    '<h6 class="type_date">' +
                        '<span class="type">' + m.type + '<br>' + m.language + '</span>' +
                        '<span class="date">🔔' + m.date + '</span>' +
                    '</h6>' +
                    '</div>';
        }
    }

    document.getElementById("soon-list");

    if (soonList) {
        soonList.innerHTML = html;
    }
}

// 14. Movie page card click events

// Click Now Showing movie card
var movieList = document.getElementById("movie-list");

if (movieList) {
    movieList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = nowshowing[card.dataset.index];

        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name) + "&tab=now";
    });
}

// Click Coming Soon movie card
var soonList = document.getElementById("soon-list");

if (soonList) {
    soonList.addEventListener("click", function(e) {
        var card = e.target.closest(".movie");

        if (!card) return;

        var movie = comingsoon[card.dataset.index];

        window.location.href = "booking.html?movie=" + encodeURIComponent(movie.name) + "&tab=coming";
    });
}

// 15. Filter panel

// Open and Close Filter Box
function toogleFilterPanel() {
    var panel = document.getElementById("filter-panel");

    if (panel.style.display === "flex") {
        panel.style.display = "none";
    } else {
        panel.style.display = "flex";
    }
}

// Stores the movies that match the selected filters
var filteredMovies = [];

// Select Language
function chooseLanguage(language, button) {
    toggleFilter(selectedLanguages, language, button);
}

// Select Age Rating
function chooseAge(age, button) {
    toggleFilter(selectedAges, age, button);
}

// Select Genre
function chooseGenre(genre, button) {
    toggleFilter(selectedGenres, genre, button);
}

// 16. Filter selection

// Common function for all filters
function toggleFilter(array, value, button) {
    var index = array.indexOf(value);

    if (index === -1) {
        array.push(value);
        button.classList.add("selected");
    } else {
        array.splice(index, 1);
        button.classList.remove("selected");
    }

    refreshMovies();
}

// 17. Movie sorting

// Choose sorting method
function chooseSort(sort) {
    filterSort = sort;

    document.getElementById("sort-rating").classList.toggle("active", sort === "rating");
    document.getElementById("sort-az").classList.toggle("active", sort === "az");

    refreshMovies();
}

// 18. Get movies matching the selected filter

function getFilteredMovies() {
    var result = [];
    var movies;

    if (currentMovieTab === "now") {
        movies = nowshowing;
    } else {
        movies = comingsoon;
    }

    for (var i = 0; i < movies.length; i++) {
        var movie = movies[i];

        // Search by movie name
        var matchSearch = movie.name.toLowerCase().includes(searchKeyword);

        // Match selected language
        var matchLanguage = selectedLanguages.length === 0 ||
                            selectedLanguages.includes(movie.language);

        // Match selected age rating
        var matchAge = selectedAges.length === 0 ||
                       selectedAges.includes(movie.ageRating);

        // Match selected genre
        var matchGenre = selectedGenres.length === 0 ||
                         selectedGenres.includes(movie.type);

        // Match selected hall
        var matchHall = inHall(movie);

        if (matchLanguage && matchAge && matchGenre && matchHall && matchSearch) {
            result.push(movie);
        }
    }

    // Sort movies
    if (currentMovieTab === "now" && filterSort === "rating") {
        result.sort(function(a, b) {
            return Number(getMovieRating(b.name)) -
               Number(getMovieRating(a.name));
        });

    } else {
        result.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    return result;
}

// 19. Refresh movie list

// Automatically update movie list
function refreshMovies() {
    filteredMovies = getFilteredMovies();

    if (currentMovieTab === "now") {
        displayMoviePage(currentMovieType);
    } else {
        displayComingSoon("all");
    }

    updateMovieCount();
    updateFilterCount();
    displaySelectedFilters();
}

// 20. Update filter button count

// Update Apply button count
function updateMovieCount() {
    var result = getFilteredMovies();

    var applyButton = document.getElementById("apply-filter-button");

    if (applyButton) {
        applyButton.textContent = "Show " + result.length + " movies";
    }
}

// Update number on filter icon
function updateFilterCount() {
    var count = selectedLanguages.length +
                selectedAges.length +
                selectedGenres.length;

    var total = document.getElementById("filterCount");

    if (total) {
        total.textContent = count;
        total.hidden = count === 0;
    }
}

// 21. Display selected filters

function displaySelectedFilters() {
    var selected = document.getElementById("selected-filters");

    if (!selected) {
        return;
    }

    selected.innerHTML = "";

    // Add language chips
    for (var i = 0; i < selectedLanguages.length; i++) {
        createFilterChip(selectedLanguages[i], "language");
    }

    // Add age chips
    for (var i = 0; i < selectedAges.length; i++) {
        createFilterChip(selectedAges[i], "age");
    }

    // Add genre chips
    for (var i = 0; i < selectedGenres.length; i++) {
        createFilterChip(selectedGenres[i], "genre");
    }

    // Add hall chip
    if (currentHall !== "All") {
        createFilterChip(currentHall, "hall");
    }

    // Add Clear all button
    if (selectedLanguages.length + selectedAges.length +
        selectedGenres.length > 0 || currentHall !== "All") {

        var clearButton = document.createElement("button");

        clearButton.className = "clear-filters";
        clearButton.textContent = "Clear all";
        clearButton.onclick = resetFilter;

        selected.appendChild(clearButton);

    } else {
        // No filters selected
    }
}

// Create an individual filter chip
function createFilterChip(value, type) {
    var selected = document.getElementById("selected-filters");

    var chip = document.createElement("button");

    chip.className = "filter-chip";
    chip.textContent = value + " ×";

    // Remove this filter when clicked
    chip.onclick = function() {
        removeFilter(value, type);
    };

    selected.appendChild(chip);
}

// 22. Remove selected filters

function removeFilter(value, type) {
    var array;

    if (type === "language") {
        array = selectedLanguages;

    } else if (type === "age") {
        array = selectedAges;

    } else if (type === "genre") {
        array = selectedGenres;

    } else if (type === "hall") {
        currentHall = "All";

        var hallButtons = document.querySelectorAll(".halls-card");

        hallButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        var allHallButton = document.querySelector('[data-hall="All"]');

        if (allHallButton) {
            allHallButton.classList.add("selected");
        }
    }

    if (type !== "hall") {
        var index = array.indexOf(value);

        if (index !== -1) {
            array.splice(index, 1);
        }
    }

    // Remove selected appearance from its button
    var buttons = document.querySelectorAll(
        "#filter-panel .filter-options button"
    );

    for (var i = 0; i < buttons.length; i++) {
        if (buttons[i].textContent.trim() === value) {
            buttons[i].classList.remove("selected");
        }
    }

    refreshMovies();
}

// 23. Apply filters

function applyFilter() {
    refreshMovies();

    document.getElementById("filter-panel").style.display = "none";
}

// 24. Reset all filters

function resetFilter() {
    selectedLanguages = [];
    selectedAges = [];
    selectedGenres = [];
    filterSort = "rating";
    currentHall = "All";

    var buttons = document.querySelectorAll("#filter-panel .filter-options button");

    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }

    // Reset all hall buttons
    var hallButtons = document.querySelectorAll(".halls-card");

    hallButtons.forEach(function(btn) {
        btn.classList.remove("selected");
    });

    // Highlight only All Hall
    var allHallButton = document.querySelector('[data-hall="All"]');

    if (allHallButton) {
        allHallButton.classList.add("selected");
    }

    // Restore default sorting
    document.getElementById("sort-rating").classList.add("active");
    document.getElementById("sort-az").classList.remove("active");

    // Remove selected filter chips
    document.getElementById("selected-filters").innerHTML = "";

    // Restore all movies
    filteredMovies = getFilteredMovies();

    refreshMovies();
}

// 25. Initialise movie filters

filteredMovies = nowshowing.slice();

updateMovieCount();
updateFilterCount();

// 26. Get movie page elements

// Homepage
var homeMovieList = document.getElementById("home-movie-list");
var homeSoonList = document.getElementById("home-soon-list");

// Movie page
var movieList = document.getElementById("movie-list");
var soonList = document.getElementById("soon-list");

// 27. Display homepage movies

if (homeMovieList) {
    showNowshowing("all");
}

if (homeSoonList) {
    showComingsoon("all");
}

// 28. Initialise movie page tabs

if (movieList && soonList) {
    var tabs = document.querySelectorAll(".movie-tab");
    var selectedButton = null;

    for (var i = 0; i < tabs.length; i++) {
        if (tabs[i].textContent.trim().toLowerCase().includes(currentMovieTab)) {
            selectedButton = tabs[i];
        }
    }

    chooseMovieTab(currentMovieTab, selectedButton);
}

// 29. Movie search

var searchInput = document.getElementById("search");

if (searchInput) {
    searchInput.addEventListener("input", function() {
        searchKeyword = searchInput.value.toLowerCase().trim();
        refreshMovies();
    });
}

// 30. Hall selection

function chooseHall(hall, button) {
    currentHall = hall;

    var buttons = document.querySelectorAll(".halls-card");

    buttons.forEach(function (btn) {
        btn.classList.remove("selected");
    });

    if (button) {
        button.classList.add("selected");
    }

    // Show only the movies for this hall
    refreshMovies();
}

// 31. Open movie page with a selected hall

// Open page with hall already chosen from halls.html page
var hallParam = new URLSearchParams(window.location.search).get("hall");

if (hallParam && hallMovies[hallParam]) {
    var hallButton = document.querySelector('[data-hall="' + hallParam + '"]');

    chooseHall(hallParam, hallButton);

    // Automatically scroll to the selected hall
    if (hallButton) {
        hallButton.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    }

} else {
    // Show all halls
    chooseHall("All", document.querySelector('[data-hall="All"]'));
}

// 32. Display available halls according to selected movie

function displayAvailableHalls(movieName) {
    var hallGroups = document.querySelectorAll(".hall-group");

    for (var i = 0; i < hallGroups.length; i++) {
        var hallType = hallGroups[i].dataset.hall;

        // Get movies belonging to this hall
        var movies = hallMovies[hallType];

        // Check whether the selected movie belongs to this hall
        if (movies && movies.includes(movieName)) {
            hallGroups[i].style.display = "block";

        } else {
            hallGroups[i].style.display = "none";
        }
    }
}

// 33. Standard showtimes

var standardTimes = [
    { time: "12:00 AM", status: "selling" },
    { time: "1:00 AM", status: "selling" },
    { time: "10:00 AM", status: "available" },
    { time: "10:30 AM", status: "sold-out" },
    { time: "1:00 PM", status: "available" },
    { time: "3:45 PM", status: "selling" },
    { time: "5:30 PM", status: "sold-out" },
    { time: "6:15 PM", status: "available" },
    { time: "9:00 PM", status: "available" },
    { time: "11:30 PM", status: "sold-out" }
];

// 34. Special showtimes

var specialTimes = [
    { time: "11:00 AM", status: "available" },
    { time: "12:30 PM", status: "available" },
    { time: "2:00 PM", status: "sold-out" },
    { time: "5:00 PM", status: "selling" },
    { time: "8:30 PM", status: "available" },
    { time: "10:00 PM", status: "sold-out" }
];

// Combine two sets of showtimes
// Combine and sort two sets of showtimes
function combineTimes(first, second) {
    return first.concat(second).sort(function(a, b) {

        function convertToMinutes(time) {
            var parts = time.match(/(\d+):(\d+)\s*(AM|PM)/i);

            var hours = parseInt(parts[1]);
            var minutes = parseInt(parts[2]);
            var period = parts[3].toUpperCase();

            if (period === "AM" && hours === 12) {
                hours = 0;
            } else if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            return hours * 60 + minutes;
        }

        return convertToMinutes(a.time) - convertToMinutes(b.time);
    });
}

// 35. Filter past showtimes

function filterPastShowtimes(times, selectedDate) {
    var now = new Date();

    // Get today's date
    var today = getDateKey(now);

    // If selected date is in the future, show all showtimes
    if (selectedDate > today) {
        return times;
    }

    // If selected date is today, filter past showtimes
    if (selectedDate === today) {
        var currentMinutes = now.getHours() * 60 + now.getMinutes();

        return times.filter(function(show) {
            var parts = show.time.match(/(\d+):(\d+)\s*(AM|PM)/i);

            var hours = parseInt(parts[1]);
            var minutes = parseInt(parts[2]);
            var period = parts[3].toUpperCase();

            // Convert to 24-hour format
            if (period === "AM" && hours === 12) {
                hours = 0;
            } else if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            var showMinutes = hours * 60 + minutes;

            // Only display upcoming showtimes
            return showMinutes > currentMinutes;
        });
    }

    return times;
}

// 36. Create dates for showtimes

function createDates(day1, day2, day3) {
    const today = new Date();

    function formatDate(date) {
        return date.getFullYear() + "-" +
               String(date.getMonth() + 1).padStart(2, "0") + "-" +
               String(date.getDate()).padStart(2, "0");
    }

    return {
        [formatDate(today)]: day1,
        [formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))]: day2,
        [formatDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2))]: day3
    };
}

function createPrebookDates(releaseDate, day1, day2, day3) {

    // Convert release date into Date object
    var date = new Date(releaseDate);

    function formatDate(date) {
        return date.getFullYear() + "-" +
               String(date.getMonth() + 1).padStart(2, "0") + "-" +
               String(date.getDate()).padStart(2, "0");
    }

    return {
        [formatDate(date)]: day1,

        [formatDate(new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate() + 1
        ))]: day2,

        [formatDate(new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate() + 2
        ))]: day3
    };
}

// 37. Get ticket status

function getTicketStatus(ticketDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const date = new Date(ticketDate + "T00:00:00");

    if (date < today) {
        return "History";
    } else if (date > today) {
        return "Coming Soon";
    } else {
        return "Today";
    }
}

// 38. Create movie showtimes

function createMovieShowtimes(pyramid, square) {
    return {
        "Sunway Pyramid": pyramid,
        "Sunway Square": square
    };
}


// 39. Movie showtime data

// Now Showing & Prebook
var showtimeData = {

    "Spider-Man: Brand New Day": createMovieShowtimes(

        // Sunway Pyramid
        createDates(
            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Screen X": specialTimes,
                "IMAX": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": specialTimes,
                "IMAX": specialTimes
            }
        ),

        // Sunway Square
        createDates(
            {
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "IMAX": specialTimes,
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Dolby": specialTimes
            }
        )
    ),

    "Mikael: Pemburu Dua Alam": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": standardTimes
            },

            {
            },

            {
                "Dolby": specialTimes
            }
        )
    ),

    "Moana 2": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "IMAX": specialTimes,
                "Junior": standardTimes,
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "IMAX": specialTimes,
                "Dolby": specialTimes,
                "Screen X": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes,
                "Screen X": specialTimes
            }
        )
    ),

    "Inside Out 2": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        ),

        createDates(
            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": standardTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "The Shadow's Edge": createMovieShowtimes(
        createDates(
            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": specialTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Clayface": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": standardTimes
            }
        )
    ),

    "Sunshine Women's Choir": createMovieShowtimes(
        createDates(
            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Mission: Impossible-Dead Reckoning": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Screen X": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Screen X": standardTimes
            },

            {
                "Screen X": standardTimes
            }
        )
    ),

    "Avengers: Infinity War": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "IMAX": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "Obsession": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            },

            {
                "IMAX": combineTimes(standardTimes, specialTimes)
            },

            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes
            }
        )
    ),

    "Resident Evil": createMovieShowtimes(
        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes),
                "Screen X": specialTimes
            },

            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Screen X": standardTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "My Love": createMovieShowtimes(
        createDates({}, {}, {}),

        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Minions & Monsters": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            },

            {
                "Junior": standardTimes
            }
        )
    ),

    "Toy Story 5": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes,
                "Junior": standardTimes
            },

            {
                "Junior": combineTimes(standardTimes, specialTimes)
            },

            {
                "Junior": standardTimes,
                "Dolby": specialTimes
            }
        ),

        createDates({}, {}, {})
    ),

    "Hi, Mom": createMovieShowtimes(
        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            },

            {
                "Dolby": combineTimes(standardTimes, specialTimes)
            }
        ),

        createDates(
            {
                "Dolby": specialTimes
            },

            {
                "Dolby": specialTimes
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Dear You": createMovieShowtimes(
        createDates({}, {}, {}),

        createDates(
            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": combineTimes(specialTimes, standardTimes)
            },

            {
                "Dolby": standardTimes
            }
        )
    ),

    "Annabelle": createMovieShowtimes(
        createPrebookDates("2027-01-28", 
            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            }
        ),

        createPrebookDates( "2027-01-28",
            {
                "Dolby": specialTimes,
                "IMAX": standardTimes
            },

            {
                "Screen X": standardTimes,
                "IMAX": specialTimes
            },

            {
                "IMAX": standardTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            }
        )
    ),

    "The Odyssey": createMovieShowtimes(
        createPrebookDates( "2027-02-26",
            {
                "IMAX": specialTimes,
                "Screen X": standardTimes
            },

            {
                "Dolby": standardTimes,
                "Screen X": specialTimes
            },

            {
                "Dolby": specialTimes,
                "IMAX": standardTimes,
                "Screen X": specialTimes
            }
        ),

        createPrebookDates( "2027-02-26",
            {
                "Dolby": specialTimes,
                "IMAX": specialTimes
            },

            {
                "Dolby": specialTimes,
                "Screen X": standardTimes,
                "IMAX": specialTimes
            },

            {
                "IMAX": specialTimes,
                "Dolby": specialTimes,
                "Screen X": standardTimes
            }
        )
    ),
};