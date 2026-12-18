// 1. Constants and saved data
// Points needed for a free small popcorn (rm 1 = 1point)
const REWARD_AT = 200;

// Movie posters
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

// Data saved by other pages
const rawOrders = readJSON("orders", []);
const lastOrderRef = localStorage.getItem("lastOrderRef");

// Data saved per user
let allReminders = readJSON(userKey("remindMovies"), []);
let redeemed = readJSON(userKey("redeemedRewards"), []);   // code, date, collected
let collectedIds = readJSON(userKey("collectedFood"), []); // order ids already collected

// Shows which tab is open: upcoming or past
let currentTab = "upcoming";

// 2. Small helpers
// Shorcut for document.getelementbyid
function $(id) {
    return document.getElementById(id);
}

// Hall keys (from halls.js)
const HALL_NAMES = {
    "dobly": "DOLBY",
    "junior": "JUNIOR",
    "imax": "IMAX",
    "screenx": "SCREEN X"
};

function hallName(value) {
    if (!value) {
        return "-";
    }
    const key = String(value).toLowerCase().replace(/\s+/g, "");
    return HALL_NAMES[key] || String(value);
}

// 3. Order conversion & "which orders are mine"
// Turn payment.js orders into simple shape this page use
function convertOrder(o) {
    const booking = o.booking || {};
    const movie = booking.movie || {};
    const tickets = booking.tickets || [];
    const customer = o.customer || {};

    // Eg: adult x 2, child x 1
    const ticketText = tickets.map(function (t) {
        return t.type + " x " + t.qty;
    }).join(", ");

    // Food: one entry per item (price = price of 1 item)
    const food = (o.cart || []).map(function (f) {
        return {qty: Number(f.qty), name: f.name, price: Number(f.price)};
    });

    return {
        id: o.ref,
        account: String(o.account || "").toLowerCase(),   // who paid (saved by payment.js)
        email: String(customer.email || "").toLowerCase(),
        movie: movie.title || "Movie",
        poster: movie.poster,
        date: movie.date || "",
        time: movie.time || "",
        venue: movie.venue || "-",
        hall: hallName(booking.hall || movie.hall || o.hall),
        seats: (booking.seats || []).join(", ") || "-",
        ticketText: ticketText || "-",
        ticketTotal: Number(o.ticketTotal) || 0,
        food: food,
        pickup: String(o.ref || "").slice(-4), // pickup code = last 4 characters of the booking ref
        total: Number(o.total) || 0,
        createdAt: o.createdAt || null
    };
}

const allOrders = rawOrders.map(convertOrder);

// Work out which orders this visitor is allowed to see
let myOrders;

if (isLoggedIn) {
    // Logged in: every order made with this account (history and points)
    const myEmail = String(me.email || "").toLowerCase();
    const myName = String(me.username || "").toLowerCase();

    myOrders = allOrders.filter(function (order) {
        if (order.account === myEmail || order.account === myName) {
            return true;
        }

        // Older orders that have no account saved: match email typed at payment
        return order.account === "" && order.email === myEmail;
    });
}

else {
    // Guest: only the booking they just paid for
    let guestOrders = allOrders.filter(function (order) {
        return order.account === "" || order.account === "guest";
    });

    if (lastOrderRef) {
        guestOrders = guestOrders.filter(function (order) {
            return order.id === lastOrderRef;
        });
    } else {
        guestOrders = guestOrders.slice(-1); //no ref saved: show the newest one
    }
    myOrders = guestOrders;
}

// 4. Date and time
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// Read the screening date and time of an order and return a date (or null if unreadable)
function showDateTime(order) {

    const dateText = order.date;
    const timeText = order.time || "".trim();

    let year, month, day;

    // Date
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateText);

    if (iso) {
        //Format: 2027-01-10
        year = Number(iso[1]);
        month = Number(iso[2]) - 1;
        day = Number(iso[3]);
    }

    else {
        // Format: 10 Jan or 10 Jan 2027
        const d = /(\d{1,2})\s+([A-Za-z]{3})[A-Za-z]*\.?,?\s*(\d{4})?/.exec(dateText);

        if (!d) {
            return null;
        }

        day = Number(d[1]);
        month = MONTHS.indexOf(d[2].toLowerCase());

        if (month === -1) {
            return null;
        }

        const booked = order.createdAt
            ? new Date(order.createdAt)
            : new Date();

        year = d[3] ? Number(d[3]) : booked.getFullYear();
    }

    // Time
    let hours, minutes;

    // 12-hour format: 9:00 PM
    const t12 = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(timeText);

    // 24-hour format: 21:00
    const t24 = /^(\d{1,2}):(\d{2})$/.exec(timeText);

    if (t12) {
        hours = Number(t12[1]) % 12;
        minutes = Number(t12[2]);

        if (t12[3].toUpperCase() === "PM") {
            hours += 12;
        }
    }

    else if (t24) {
        hours = Number(t24[1]);
        minutes = Number(t24[2]);
    }

    else {
        return null;
    }

    // Validate time
    if (hours > 23 || minutes > 59) {
        return null;
    }

    // Combine local time
    let when = new Date(year, month, day, hours, minutes);

    if (isNaN(when.getTime())) {
        return null;
    }

    // If year is missing and date has already passed, assume the screening is next year
    if (!iso && !/\d{4}/.test(dateText)) {

        const booked = order.createdAt
            ? new Date(order.createdAt)
            : new Date();

        if (when < booked) {
            when.setFullYear(when.getFullYear() + 1);
        }
    }

    return when;
}

// Check if movie had alr been watched
function isPast(order) {
    const when = showDateTime(order);
    if (when === null) {
        return false; // cannot read the date: treat as upcoming
    }
    return when < new Date();
}

// Total price of food in one order
function foodTotal(order) {
    let total = 0;
    for (const item of order.food) {
        total += item.qty * item.price;
    }
    return total;
}

// Everything paid for one order (tickets and food)
function orderTotal(order) {
    return order.total || (order.ticketTotal + foodTotal(order));
}

// HTML helpers (posters and fake qr)
// Poster box for an order or reminder
function posterHTML(item) {
    const image = item.poster || item.image || posters[item.movie || item.name];
    if (image) {
        return `<div class="poster photo" style="background-image:url('${image}')"></div>`;
    }
    return `<div class = "poster"></div>`
}

// Fake qr code
function fakeQR(seed) {
    let number = 0;
    for (const letter of String(seed)) {
        number = (number * 31 + letter.charCodeAt(0)) >>> 0;
    }

    let squares = "";
    for (let i = 0; i < 121; i++) {
        number = (number * 1664525 + 1013904223) >>> 0;
        const isBlack = (number >>> 28) > 6;
        squares += `<i class="${isBlack ? "black" : ""}"></i>`;
    }
    return `<div class="qr">${squares}</div>`;
}

// 5. Profile strip & points (RM1 = 1 point)
function showProfile() {

    // Guest: no profile, no points
    if (!isLoggedIn) {
        $("strip").innerHTML = `
        <div class="who">
            <b>Booking as a guest</b>
            <span>Log in or sign up to earn points</span>
        </div>
        <a class="button gold" href="login.html">Log in</a>`;
        return;
    }

    // Points = total spend - points alr used on rewards
    let totalSpend = 0;
    for (const order of myOrders) {
        totalSpend += orderTotal(order);
    }

    const earned = Math.floor(totalSpend);
    const points = earned - redeemed.length * REWARD_AT;
    const percent = Math.min(100, (points / REWARD_AT) * 100);
    const pointsLeft = Math.max(0, REWARD_AT - points);

    let note = `${pointsLeft} more points for a free small popcorn · RM 1 = 1 point`;
    let redeemHTML = "";

    // Enough points: show the redeem button
    if (points >= REWARD_AT) {
        note = "You've earned a free small popcorn!";
        redeemHTML = `<button class = "button gold redeem_btn" id="redeemBtn" type="button">Redeem</button>`;
    }

    $("strip").innerHTML = `
    <div class="avatar" id="avatar"></div>
    <div class="who">
        <b id="username"></b>
        <span id="userEmail"></span>
    </div>

    <div class="points">
        <div class="points_top">
            <span>Lumière Cinema</span>
            <b>${points} / ${REWARD_AT}</b>
        </div>

        <div class="bar">
            <div style="width: ${percent}%"></div>
        </div>
        <small>${note}</small>
        ${redeemHTML}
    </div>

    <button class = "button logout_btn" id = "logoutBtn" type = "button">Log out</button>
    `;

    if ($("redeemBtn")) {
        $("redeemBtn").onclick = redeemReward;
    }

    // Show username, email and avatar
    $("username").textContent = me.username;
    $("userEmail").textContent = me.email;
    $("avatar").textContent = me.username.slice(0, 2).toUpperCase();

    // Apply profile icon colour
    $("avatar").style.backgroundColor = getProfileColor(me.username);
    $("avatar").style.color = "white";
    
    //Log out
    $("logoutBtn").onclick = function () {
        if (typeof logout === "function") {
            logout();
        } else {
            localStorage.removeItem("currentUser");
        }
        window.location.href = "home.html";
    };

}

// Spend 200 points on a free popcorn
function redeemReward() {
    const code = "PC" + Date.now().toString().slice(-6);

    redeemed.push({
        code:code,
        date: new Date().toLocaleDateString("en-GB"),
        collected: false
    });
    saveJSON(userKey("redeemedRewards"), redeemed);

    showRewardPopup(code);
    showProfile(); //if points < 200, button dissapears
    showFood(); //reward shows up in food section
}

// Popup with the reward qr and code
function showRewardPopup(code) {
    const overlay = document.createElement("div");
    overlay.className = "modal_overlay";
    overlay.innerHTML = `
        <div class = "card modal">
            <h3>Free Small Popcorn 🍿</h3>
            ${fakeQR(code)}
            <div class = "pickup">Reward code<b>${code}</b></div>
            <p>Show this at the counter to collect your free small popcorn.</p>
            <button class = "button gold" id="closeModal" type="button">Done</button>
        </div>
    `;
    document.body.appendChild(overlay);

    function close() { 
        overlay.remove();
    }

    $("closeModal").onclick = close;

    //clicking the dark background also closes it
    overlay.onclick = function (e) {
        if (e.target === overlay) {
            close();
        }
    };
}

//7. Payment confirmation banner (only after a new payment: ?new=1)
function showConfirmation() {
    const params = new URLSearchParams(window.location.search);

    //Not new payments: keep banner hidden
    if (params.get("new") !== "1" || myOrders.length === 0) { 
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

    $("confirmText").textContent = text;
    $("confirm").hidden = false;

}

// 7. Tickets (upcoming/past)
// Full ticket card with fake qr (on upcoming tab)
function upcomingTicketHTML(order) {
    return `
        <article class="card order">
            ${posterHTML(order)}
            <div class="order_body">
                <span class="status">Booked</span>
                <h3>${order.movie}</h3>
                <div class="grid">
                    <div>
                        <small>Date and time</small>
                        <b>${order.date}, ${order.time}</b>
                    </div>
                    <div>
                        <small>Venue</small>
                        <b>${order.venue}</b>
                    </div>
                    <div>
                        <small>Hall</small>
                        <b>${order.hall}</b>
                    </div>
                    <div>
                        <small>Seats</small>
                        <b>${order.seats}</b>
                    </div>
                    <div>
                        <small>Tickets</small>
                        <b>${order.ticketText}</b>
                    </div>
                </div>

                <div class="paid">
                    <span>Tickets paid</span>
                    <span>RM ${order.ticketTotal.toFixed(2)}</span>
                </div>
            </div>

            <div class="stub">
                <div>${fakeQR(order.id)}<small>Scan at the entrance</small></div>
                <div class="stub_seats">Seats <b>${order.seats}</b></div>
            </div>
        </article>
    `;
}

// Small row for a movie already watched (past tab)
function pastTicketHTML(order) {
    return `
        <div class="card row">
            ${posterHTML(order)}
            <div class="text">
                <b>${order.movie}</b>
                <span>Watched on ${order.date} ⋅ ${order.venue || "Cinema unavailable"} ⋅ ${order.hall}</span>
            </div>
        </div>
    `;
}

// Expandable past food order (past tab)
function pastFoodHTML(order, collected) {
    let foodLines = "";

    for (const item of order.food) {
        const lineTotal = item.qty * item.price;

        foodLines += `
            <div class="past_food_line">
                <span>${item.qty} × ${item.name}</span>
                <span>RM ${lineTotal.toFixed(2)}</span>
            </div>
        `;
    }

    return `
        <details class="card past_food">
            <summary class="past_food_header">
                <div class="past_food_info">
                    <b>${order.movie}</b>
                    <span>${order.date}</span>
                </div>

                <span class="tag">${collected ? "Collected" : "Not collected"}</span>

                <div class="past_food_total">
                    <b>RM ${foodTotal(order).toFixed(2)}</b>
                    <span class="expand_text">View items⌄</span>
                </div>
            </summary>

            <div class="past_food_content">
                <div class="past_food_list">
                    ${foodLines}
                </div>

                <div class="past_food_bottom">
                    <span>Total food and drinks</span>
                    <b>RM ${foodTotal(order).toFixed(2)}</b>
                </div>
            </div>
        </details>
    `;
}

// All past food orders and collected rewards (past tab)
function pastFoodSectionHTML() {
    let foodHistory = "";
    let rewardHistory = "";

    // Food from past movies, or anything already collected
    for (const order of myOrders) {
        const collected = collectedIds.includes(order.id);

        if (order.food.length === 0 || (!collected && !isPast(order))) {
            continue;
        }
        foodHistory += pastFoodHTML(order, collected);
    }

    // Free popcorn rewards that were collected
    for (const r of redeemed) {
        if (r.collected) {
            rewardHistory += `
                <div class="card row">
                    <div class="text">
                        <b>1 × Free Small Popcorn</b>
                        <span>Redeemed on ${r.date}</span>
                    </div>

                    <span class="tag">Collected</span>
                    <b>Free</b>
                </div>
            `;
        }
    }

    return `
        <h2>Past Food and Drinks</h2>

        ${foodHistory || rewardHistory
            ? foodHistory + rewardHistory
            : '<div class="card empty">No past food, drinks or rewards yet.</div>'
        }
    `;
}

// Draw the tickets list for the chosen tab
function showTickets(tab) {
    let ticketHTML = "";

    for (const order of myOrders) {
        // Skip orders that belong on the other tab
        if ((tab === "past") !== isPast(order)) {
            continue;
        }

        ticketHTML += (tab === "upcoming")
            ? upcomingTicketHTML(order)
            : pastTicketHTML(order);
    }

    let html;

    if (tab === "past") {
        const emptyMsg = `<div class="card empty">No past tickets yet.</div>`;
        html = (ticketHTML || emptyMsg) + pastFoodSectionHTML();
    } else {
        html = ticketHTML || `<div class="card empty">No upcoming tickets yet.</div>`;
    }

    $("tickets").innerHTML = html;
}

// 8. Food and drinks (upcoming orders only)

function showFood(tab = currentTab) {
    let active = "";

    for (const order of myOrders) {

        // Food from upcoming movies that has not been collected
        const collected = collectedIds.includes(order.id);

        if (order.food.length === 0 || collected || isPast(order)) {
            continue;
        }

        active += upcomingFoodHTML(order);
    }

    // Free popcorn rewards not yet collected
    for (const r of redeemed) {
        if (!r.collected) {
            active += `
                <div class="card food">
                    <div class="food_top">
                        <div>
                            <b>Free Small Popcorn</b>
                            <span>Redeemed with points · collect at the counter</span>
                        </div>

                        <div class="pickup">
                            Reward code
                            <b>${r.code}</b>
                        </div>
                    </div>

                    <button class="button gold collect_btn" type="button"
                            onclick="collectReward('${r.code}')">
                        Collected
                    </button>
                </div>
            `;
        }
    }

    // Nothing to show
    if (active === "") {
        active = `<div class="card empty">No food or drinks ordered.</div>`;
    }

    $("food").innerHTML = active;
}

// Expandable upcoming food order
function upcomingFoodHTML(order) {
    let foodLines = "";

    for (const item of order.food) {
        const lineTotal = item.qty * item.price;

        foodLines += `
            <div class="past_food_line">
                <span>${item.qty} × ${item.name}</span>
                <span>RM ${lineTotal.toFixed(2)}</span>
            </div>
        `;
    }

    return `
        <details class="card past_food">

            <summary class="past_food_header">

                <div class="past_food_info">
                    <b>${order.movie}</b>
                    <span>${order.date}</span>
                </div>

                <div class="pickup">
                    Pickup code
                    <b>${order.pickup}</b>
                </div>

                <div class="past_food_total">
                    <b>RM ${foodTotal(order).toFixed(2)}</b>
                    <span class="expand_text">View items⌄</span>
                </div>

            </summary>

            <div class="past_food_content">

                <p><b>Collect at the counter</b></p>
                <p>Show your pickup code before the movie.</p>

                <div class="past_food_list">
                    ${foodLines}
                </div>

                <div class="past_food_bottom">
                    <span>Total food and drinks</span>
                    <b>RM ${foodTotal(order).toFixed(2)}</b>
                </div>

                <div class="collect_row">
                    <button class="button gold collect_btn" type="button"
                            onclick="collectOrder('${order.id}')">
                        Collected
                    </button>
                </div>

            </div>

        </details>
    `;
}

// Mark a food order as collected
function collectOrder(id) {
    if (!confirm("Mark this order as collected?")) {return;}
    if (!collectedIds.includes(id)) {
        collectedIds.push(id);
    }
    saveJSON(userKey("collectedFood"), collectedIds);
    showFood();
}

// Mark a popcorn reward as collected
function collectReward(code) {
    if (!confirm("Mark this reward as collected?")) {
        return;
    }
    const r = redeemed.find(x => x.code === code);

    if (r) {
        r.collected = true;
    }
    saveJSON(userKey("redeemedRewards"), redeemed);
    showFood();
}

// 9. Reminders (saved by movie.js)
function showReminders() {
    let html = "";

    allReminders.forEach(function (r, index) {
        const daysLeft = Math.ceil((new Date(r.releaseDate) - new Date()) / (1000 * 60 * 60 * 24));
        const tagText = daysLeft > 0 ? daysLeft + " days to go ": "Now showing";

        html += `
            <div class = "card row">
                ${posterHTML(r)}
                <div class = "text">
                    <b>${r.name}</b>
                    <span>${r.type} · Opens ${r.date}</span>
                </div>

                <span class = "tag">${tagText}</span>
                <button class = "button" onclick = "removeReminder(${index})">Remove</button>
            </div>
        `;
    });

    if (html === "") {
        html = `
            <div class = "card empty">No reminders yet. Tap "Remind me" on an upcoming movie.</div>
        `;
    }
    $("reminders").innerHTML = html;
}

// Called when remove is clicked
function removeReminder(index) {
    allReminders.splice(index, 1); //remove it from the list

    saveJSON(userKey("remindMovies"), allReminders); //save the shorter list
    showReminders();
}

// 10. Review form (only for movies users has alr watched)
// Chosen star rating (0 = none yet)
let rating = 0;

// Dropdown with past movie user alr wacthed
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

// Create 5 star button
for (let i = 1; i <= 5; i++) {
    $("stars").innerHTML += `<button data-n = "${i}">★</button>`;
}

// Star clicked: remember the rating and color of the star gold
$("stars").onclick = function (event) {
    const n = event.target.dataset.n;
    if (!n) {return;}
    rating = Number(n);
    const allStars = $("stars").children;
    for (let i = 0; i < allStars.length; i ++) {
        allStars[i].classList.toggle("on", i < rating);
    }
};

// "What stood out" chip clicked: switch on/off
$("chips").onclick = function (event) {
    if (event.target.classList.contains("chip")) {
        event.target.classList.toggle("on");
    }

    //others open textbox, and close when switch off
    if (event.target.id === "othersChip") {
        const isOn = event.target.classList.contains("on");
        $("othersInput").hidden = !isOn;

        if (isOn) {
            $("othersInput").focus();
        }
        else {
            $("othersInput").value = "";
        }
    }
};

// "Post review" clicked
$("postBtn").onclick = function () {
    const message = $("message");
    const text = $("reviewText").value.trim();
    const movie = $("movieSelect").value;
    message.className = "error";

    // Validation
    if (!isLoggedIn) {
        message.textContent = "Please log in to review movies you've watched";
        return;
    }
    if (movie === "") {
        message.textContent = "Please select a movie you have watched";
        return;
    }

    //if rating 0 error
    if (rating === 0) {
        message.textContent = "Please select a star rating";
        return;
    }
    if (text === "") {
        message.textContent = "Please write a few words";
        return;
    }

    //validate others chip
    if ($("othersChip").classList.contains("on") && $("othersInput").value.trim() === "") {
        message.textContent = "Please type what else stood out, or untick Others";
        return;
}

    // "reviews" is the shared array from reviews.js: one review per movie per user
    const already = reviews.some(r => r.username === me.username && r.movie === movie);
    if (already) {
        message.textContent = "You already reviewed this movie.";
        return;
    }

    // Save ther review
    const tags = [];

    document.querySelectorAll(".chip.on").forEach(function (chip) {
        if (chip.id === "othersChip") {
            //Save what user typed
            tags.push($("othersInput").value.trim());
        }
        else {
            tags.push(chip.textContent.trim());
        }
        
    });

    reviews.push({
        username: me.username,
        movie: movie,
        rating: rating,
        experiences: tags,
        comment: text,
        date: new Date().toLocaleDateString("en-GB")
    });
    saveJSON("reviews", reviews);

    // Reset the form
    rating = 0;

    for (const star of $("stars").children) {
        star.classList.remove("on");
    }
    document.querySelectorAll(".chip.on").forEach(function (chip) {
        chip.classList.remove("on");
    });

    $("othersInput").value = "";
    $("othersInput").hidden = true;
    $("reviewText").value = "";

    message.className = "success";
    message.textContent = "Review posted. Thank you!";

    // Refresh the review lidts (function from reviews.js)
    displayAllReviews();

    if (currentReviewMovie !== "") {
        displayMovieReviews(currentReviewMovie);
    }
};

// 11. Tab buttons
$("upcomingBtn").onclick = function () {
    $("upcomingBtn").classList.add("active");
    $("pastBtn").classList.remove("active");
    $("ticketTitle").textContent = "Upcoming Tickets";

    // Show the upcoming-only sections
    $("foodSection").style.display = "block";
    $("reminderSection").style.display = "block";

    currentTab = "upcoming";
    showTickets("upcoming");
    showFood();
};

$("pastBtn").onclick = function () {
    $("pastBtn").classList.add("active");
    $("upcomingBtn").classList.remove("active");
    $("ticketTitle").textContent = "Past Tickets";

    // Hide the upcoming-only sections
    $("foodSection").style.display = "none";
    $("reminderSection").style.display = "none";

    currentTab = "past";
    showTickets("past");
};

// 12. Start up (runs when page loads)
showProfile();
showConfirmation();
showTickets("upcoming");
showFood();
showReminders();
fillMovieDropdown();
window.getProfileColor = getProfileColor;