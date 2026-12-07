//storage functions
function saveData(name, value) {
    localStorage.setItem("lumiere_" + name, JSON.stringify(value));
}

function getData(name) {
    const text = localStorage.getItem("lumiere_" + name);
    if (text === null) {
        if (name === "currentUser" || name === "pendingOrder") {
            return {};
        }
        return [];
    }
    return JSON.parse(text);
}


// true = fill the page with fake data to test
// false = real data from other page
const userDemoData = true;

//points
const REWARD_AT = 200;

//movie posters
const posters = {
    "Spider-Man: Brand New Day": "../Images/Movies/now_showing/spiderman_poster.jpg",
    "Avengers: Infinity War": "../Images/Movies/now_showing/avengers.jpg",
    "Mikael: Pemburu Dua Alam": "../Images/Movies/now_showing/mikael.jpg",
    "Mission: Impossible-Dead Reckoning": "../Images/Movies/now_showing/mission_impossible_poster.jpg",
    "The Shadow's Edge": "../Images/Movies/now_showing/shadow_edge.jpg",
    "Resident Evil": "../Images/Movies/now_showing/resident_evil_poster.jpg",
    "Inside Out 2": "../Images/Movies/now_showing/inside_out.jpg",
    "Minions & Monsters": "../Images/Movies/now_showing/minions.jpg",
    "Moana 2": "../Images/Movies/now_showing/moana.jpg",
    "Toy Story 5": "../Images/Movies/now_showing/toy_story_poster.jpg",
    "Dear You": "../Images/Movies/now_showing/dear_you.jpg",
    "Hi, Mom": "../Images/Movies/now_showing/hi_mom.webp",
    "My Love": "../Images/Movies/now_showing/my_love.webp",
    "Sunshine Women's Choir": "../Images/Movies/now_showing/sunshine_women_choir.jpg",
    "Clayface": "../Images/Movies/now_showing/clayface.webp",
    "Obsession": "../Images/Movies/now_showing/obsession.jpg"
};

//  DEMO ONLY SECTION (for testing purpose only)
const demoMode = new URLSearchParams(window.location.search).get("demo"); //user, guest or null
const isDemo = (demoMode === "user" || demoMode === "guest");

function makeDemoData(kind) {
    const spiderMan = {
        id: "LC-20481",
        movie: "Spider-Man: Brand New Day",
        date: "2026-12-07", 
        time: "9:15 PM",
        cinema: "Sunway Pyramid",
        hall: "IMAX with laser", 
        seats: "H7, H8",
        ticketTotal: 38,
        pickup: "7Q4",
        food: [
            {qty: 1, name: "Large popcorn salted", price: 14},
            {qty: 2, name: "Large coke", price: 6.5}
        ]
    };

    if (kind === "guest") {
        spiderMan.username = "guest"; //guest's username is saved as guest
        return {
            me: {},
            orders: [spiderMan],
            reminders: [],
            lastOrderID: spiderMan.id
        };
    }

    //logged-in demo: 3 bookings (2 upcoming and 1 alr watched)
    spiderMan.username = "drjavid";

    return {
        me: {username: "drjavid"},
        orders: [
            {
                id: "LC-19980",
                username: "drjavid",
                movie: "Inside Out 2",
                date: "2026-12-12",
                time: "3:30 PM",
                cinema: "Sunway Pyramid",
                hall: "Hall 5",
                seats: "C3",
                ticketTotal: 19,
                food: [],
            },
            
            {
                id: "LC-20455",
                username: "drjavid",
                movie: "Toy Story 5",
                date: "2026-11-28",
                time: "7:00 PM",
                cinema: "Sunway Square",
                hall: "Hall 3",
                seats: "D4",
                ticketTotal: 19,
                food: [],
            },
            spiderMan
        ],

        reminders: [
            {
                username: "drjavid",
                movie: "Starfall Express",
                opens: "2026-12-20",
                note: "On sale, opening day"
            },

            {
                username: "drjavid",
                movie: "Salt & Thunder",
                opens: "2027-01-09",
                note: "On sale"
            }
        ],

        lastOrderID: spiderMan.id        
    };
}

//load all data
let me, allOrders, allReminders, lastOrderID;

if (isDemo) {
    const demo = makeDemoData(demoMode);    //fake data, kept in memory only
    me = demo.me;
    allOrders = demo.orders;
    allReminders = demo.reminders;
    lastOrderID = demo.lastOrderID;
}

else {
    me = getData("currentUser");
    allOrders = getData("orders");
    allReminders = getData("reminders");
    lastOrderID = getData("lastOrderID");
}

//check if someone is logged in, if not, false for guests
const isLoggedIn = Boolean(me.username);

//which order should this visitor see?
let myOrders;

if (isLoggedIn) {
    //logged in: shows EVERY order theyve ever made (history n points)
    myOrders = allOrders.filter(order => order.username === me.username);
}

else {
    //guets: only shows the booking they paid for
    myOrders = allOrders.filter(order => order.id === lastOrderID && order.username === "guest");
}

//reminders only for logged in users
const myReminders = isLoggedIn ? allReminders.filter(r => r.username === me.username) : [];

//other stuff
function $(id) { //shortcut: document.getelementbyid("strip") becomes $("strip")
    return document.getElementById(id);
}

//tuns 2026-12-07 to mon 7 dec
function isPast(order) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const screeningDate = new Date(order.date + "T00:00:00");

    return screeningDate < today;
}

//check if movie had alr been watch
function isPast(order) {
    return new Date(order.date) < new Date();
}

//total price of food
function foodTotal(order) {
    let total = 0;
    for (const item of order.food) {
        total += item.qty * item.price;
    }
    return total;
}

//price for ticket + food
function orderTotal(order) {
    return order.ticketTotal + foodTotal(order);
}

function posterHTML(item) {
    const image = item.poster || posters[item.movie];
    if (image) {
        return `<div class = "poster photo" style = "background-image:url('${image}')"></div>`;
    }
    return `<div class = "poster"></div>`
}

//fake qr code
function fakeQR(seed) {
    let number = 0;
    for (const letter of seed) {
        number = (number * 31 + letter.charCodeAt(0)) >>> 0;
    }

    let squares = "";
    for (let i = 0; i < 121; i++) {
        number = (number * 1664525 + 1013904223) >>> 0;
        const isBlack = (number >>> 28) > 6;
        squares += `<i class="${isBlack ? "black" : ""}"></i>`;
    }
    return `<div class = "qr">${squares}</div>`;
}

//profile + points (Rm 1 = 1 point) + guest
function showProfile() {

    //guest: no profile, no points
    if (!isLoggedIn) {
        $("strip").innerHTML = `
        <div class = "who">
            <b>Booking as a guest</b>
            <span>Log in or sign up to earn points</span>
        </div>
        <a class = "button gold" href = "login.html">Log in</a>`;
        return;
    }

    //logged in
    let totalSpend = 0;
    for (const order of myOrders) {
        totalSpend += orderTotal(order);
    }

    const points = Math.floor(totalSpend); //27.5 -> 27 (float to int)
    const percent = Math.min(100, (points / REWARD_AT) * 100);
    const pointsLeft = Math.max(0, REWARD_AT - points);

    let note = `${pointsLeft} more points for a free small popcorn ⋅ RM 1 = 1 point`;

    if (points >= REWARD_AT) {
        note = "You've earned a free small popcorn! Show this at the counter.";
    }

    $("strip").innerHTML = `
    <div class = "avatar" id = "avatar"></div>
    <div class = "who">
        <b id = "username"></b>
        <span>Welcome back</span>
    </div>

    <div class = "points">
        <div class = "points_top">
            <span>Lumière Cinema</span>
            <b>${points} / ${REWARD_AT}</b>
        </div>

        <div class = "bar">
            <div style = "width: ${percent}%"></div>
        </div>
        <small>${note}</small>
    </div>
    `;

    //show something the user typed
    $("username").textContent = me.username;
    $("avatar").textContent = me.username.slice(0, 2).toUpperCase();
}

//payment comfirmation
function showComfirmation() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("new") !== "1" || myOrders.length === 0) { //if not new payment become hidden
        return;
    }
    const newest = myOrders[myOrders.length - 1]; //last order = newest

    let text = "Your booking is confirmed.";
    if (isLoggedIn) {
        text += ` You earned ${Math.floor(orderTotal(newest))} points.`;
    }

    else {
        text += " Log in or sign up next time to collect points."
    }

    $("comfirmText").textContent = text;
    $("comfirm").hidden = false;

}

//tickets: upcoming / past
function showTickets(tab) {
    let html = "";

    for (const order of myOrders) {
        //skip orders that dont belong on the other tab
        if ((tab === "past") !== isPast(order)) {
            continue;
        }

        if (tab === "upcoming") {
            //full ticket card with fake qr
            html += `
                <article class = "card order">
                    ${posterHTML(order)}
                    <div class = "order_body">
                        <span class = "status">Booked</span>
                        <h3>${order.movie}</h3>
                        <div class = "grid">
                            <div>
                                <small>Date and time</small>
                                <b>${formatDate(order.date)}, ${order.time}</b>
                            </div>

                            <div>
                                <small>Cinema</small>
                                <b>${order.cinema}</b>
                            </div>

                            <div>
                                <small>Hall</small>
                                <b>${order.hall}</b>
                            </div>

                            <div>
                                <small>Seats</small>
                                <b>${order.seats}</b>
                            </div>
                        </div>

                        <div class = "paid">
                            <span>Tickets paid</span>
                            <span>RM ${order.ticketTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <div class = "stub">
                        <div>${fakeQR(order.id)}<small>Scan at the entrance</small></div>
                    </div>
                </article>
            `;
        }

        else {
            //small row for movie alr watched
            html += `
                <div class = "card row">
                    ${posterHTML(order)}
                    <div class = "text">
                        <b>${order.movie}</b>
                        <span>Watched on ${formatDate(order.date)} ⋅ ${order.cinema}</span>
                    </div>
                </div>
            `;
        }
    }

    if (html === "") {
        html = `<div class = "card empty">No ${tab} tickets yet.</div>`
    }
    $("tickets").innerHTML = html;
}

$("upcomingBtn").onclick = function () {
    $("upcomingBtn").classList.add('active');
    $("pastBtn").classList.remove("active");
    showTickets("upcoming");
};

$("pastBtn").onclick = function () {
    $("pastBtn").classList.add('active');
    $("upcomingBtn").classList.remove("active");
    showTickets("past");
};

//food and drinks
function showFood() {
    let html = "";

    for (const order of myOrders) {
        if (order.food.length === 0) {
            continue;
        }

    let lines = "";
    for (const item of order.food) {
        const lineTotal = item.qty * item.price;
        lines += `
            <div class = "line">
                <span>${item.qty} x ${item.name}</span>
                <span>RM ${lineTotal.toFixed(2)}</span>
            </div>
        `;
        }   

        html += `
            <div class = "card food">
                <div class = "food_top">
                    <div>
                        <b>Collect at the counter</b>
                        <span>Show your pickup code before the movie</span>
                    </div>

                    <div class = "pickup">
                        Pickup code
                        <b>${order.pickup}</b>
                    </div>
                </div>
                ${lines}

                <div class = "line total">
                    <span>Total</span>
                    <span>RM ${foodTotal(order).toFixed(2)}</span>
                </div>
            </div>
        `;
    }

    if (html === "") {
        html = `<div class = "card empty">No food or drinks ordered.</div>`
    }
    $("food").innerHTML = html;
}

//reminders (for loggend in users only)
function showReminders() {
    let html = "";

    myReminders.forEach(function (r, index) {
        const daysLeft = Math.ceil((new Date(r.opens) - new Date()) / (1000 * 60 * 60 * 24));
        const tagText = daysLeft > 0 ? daysLeft + " days to go ": "Now showing";

        html += `
            <div class = "card row">
                ${posterHTML(r)}
                <div class = "text">
                    <b>${r.movie}</b>
                    <span>Opens ${formatDate(r.opens)} ⋅ ${r.note}</span>
                </div>

                <span class = "tag">${tagText}</span>
                <button class = "button" onclick = "removeReminder(${index})">Remove</button>
            </div>
        `;
    });

    if (html === "") {
        if (isLoggedIn) {
            html = `
                <div class = "card empty">No reminders yet. Tap "Remind me" on an upcoming movie.</div>
            `;
        }

        else {
            html = `
            <div class = "card empty">Log in to set reminders for upcoming movies.</div>
            `;
        }
    }
    $("reminders").innerHTML = html;
}

//called when remove is clicked
function removeReminder(index) {
    const reminderToRemove = myReminders[index]; //check which reminder was clicked
    myReminders.splice(index, 1); //remove it from the list
    allReminders = allReminders.filter(r => r !== reminderToRemove);

    if (!isDemo) {
        saveData("reminders", allReminders); //demo data is never saved
    }
    showReminders();
}

//review form (only for the movie user had alr watched)
let rating = 0;

//dropdown with past movie user alr wacthed
function fillMovieDropdown() {
    let options = "";
    const added = [];   //movies alr added to avoid doubles

    for (const order of myOrders) {
        if (isPast(order) && !added.includes(order.movie)) {
            options += `<option>${order.movie}</option>`;
            added.push(order.movie);
        }
    }
    if (options === "") {
        options = isLoggedIn
        ? `<option value = "">No watched movies yet</option>`
        : `<option value = "">Log in to review movies you've watched</option>`;
    }
    $("movieSelect").innerHTML = options;
}

//5 star button
for (let i = 1; i <= 5; i++) {
    $("stars").innerHTML += `<button data-n = "${i}">★</button>`;
}

//when a star is clicked: rmb rating and color star gold
$("stars").onclick = function (event) {
    const n = event.target.dataset.n;
    if (!n) {return;}
    rating = Number(n);
    const allStars = $("stars").children;
    for (let i = 0; i < allStars.length; i ++) {
        allStars[i].classList.toggle("on", i < rating);
    }
};

//when a star is clicked: off / on
$("chips").onclick = function (event) {
    if (event.target.classList.contains("chip")) {
        event.target.classList.toggle("on");
    }
};

//when post review is clicked
$("postBtn").onclick = function() {
    const message = $("message");
    const text = $("reviewText").value.trim();
    const movie = $("movieSelect").value;
    message.className = "error";

    //check if everything is filled in (stop with reuturn if not)
    if (!isLoggedIn) {
        message.textContent = "Please log in to review movies you've watched";
        return;
    }

    if (movie === "") {
        message.textContent = "You have not watched any movies to review yet";
        return;
    }

    if (rating === 0) {
        message.textContent = "Please select a star rating";
        return;
    }

    if (text === "") {
        message.textContent = "Please write a few words";
        return;
    }

    //collect names of the chips that are switched on
    const tags = [];
    document.querySelectorAll(".chip.on").forEach(function (chip) {
        tags.push(chip.textContent);
    });

    //has this user alr review the movie?
    const reviews = getData("reviews");
    const already = reviews.some(r => r.username === me.username && r.movie === movie);

    if (already) {
        message.textContent = "You already reviewed this movie.";
        return;
    }

    //add the new review and save (demo are not saved)
    reviews.push ({username: me.username, movie: movie, rating: rating, text: text, tags: tags});
    if (!isDemo) {
        saveData("reviews", reviews);
    }

    message.className = "";
    message.textContent = "Review posted. Thank you!";
    $("reviewText").value = "";
};


showProfile();
showComfirmation();
showTickets("upcoming");
showFood();
showReminders();
fillMovieDropdown();