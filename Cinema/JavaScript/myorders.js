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

//load all data saved from other page
const rawOrders = readJSON("orders", []);
let allReminders = readJSON(userKey("remindMovies"), []);
const lastOrderRef = localStorage.getItem("lastOrderRef");
let redeemed = readJSON(userKey("redeemedRewards"), []);   //code, date, collected
let collectedIds = readJSON(userKey("collectedFood"), []); //order ids already collected
let currentTab = "upcoming";

//turn payment.js orders into simple shape this page use
function convertOrder(o) {
    const booking = o.booking || {};
    const movie = booking.movie || {};
    const tickets = booking.tickets || [];
    const customer = o.customer || {};

    //adult x 2, child x 1
    const ticketText = tickets.map(function (t) {
        return t.type + " x " + t.qty;
    }).join(", ");

    //food: one entry per item (price = price of 1 item)
    const food = (o.cart || []).map(function (f) {
        return {qty: Number(f.qty), name: f.name, price: Number(f.price)};
    });

    return {
        id: o.ref,
        account: String(o.account || "").toLowerCase(),   //who paid (saved by payment.js)
        email: String(customer.email || "").toLowerCase(),
        movie: movie.title || "Movie",
        poster: movie.poster,
        date: movie.date || "",
        time: movie.time || "",
        venue: movie.venue || "-",
        seats: (booking.seats || []).join(", ") || "-",
        ticketText: ticketText || "-",
        ticketTotal: Number(o.ticketTotal) || 0,
        food: food,
        pickup: String(o.ref || "").slice(-4), //pickup code = last 4 characters of the booking ref
        total: Number(o.total) || 0,
        createdAt: o.createdAt || null
    };
}

const allOrders = rawOrders.map(convertOrder);

//check which order should this visitor see
let myOrders;

if (isLoggedIn) {
    //every order made with this account (history n points)
    const myEmail = String(me.email || "").toLowerCase();
    const myName = String(me.username || "").toLowerCase();

    myOrders = allOrders.filter(function (order) {
        if (order.account === myEmail || order.account === myName) {
            return true;
        }

        //older orders that have no account saved: match email typed at payment
        return order.account === "" && order.email === myEmail;
    });
}

else {
    //guest: only the booking they just paid for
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

//other stuff
function $(id) {
    return document.getElementById(id);
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// Get the actual screening date and time
function showDateTime(order) {

    const dateText = order.date;
    const timeText = order.time || "";

    let year, month, day;

    // Extract screening date
    const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateText);

    if (iso) {
        year = Number(iso[1]);
        month = Number(iso[2]) - 1;
        day = Number(iso[3]);
    }

    else {
        // Example: 10 Jan or 10 Jan 2027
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

    // Extract screening time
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

    // Combine date and time using local time
    let when = new Date(year, month, day, hours, minutes);

    if (isNaN(when.getTime())) {
        return null;
    }

    // If year is missing and date has already passed,
    // assume the screening is next year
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

//check if movie had alr been watched
function isPast(order) {
    const when = showDateTime(order);
    if (when === null) {
        return false; //cannot read the date: treat as upcoming
    }
    return when < new Date();
}

//total price of food
function foodTotal(order) {
    let total = 0;
    for (const item of order.food) {
        total += item.qty * item.price;
    }
    return total;
}

//everything paid for one order (tickets + food)
function orderTotal(order) {
    return order.total || (order.ticketTotal + foodTotal(order));
}

//poster
function posterHTML(item) {
    const image = item.poster || item.image || posters[item.movie || item.name];
    if (image) {
        return `<div class="poster photo" style="background-image:url('${image}')"></div>`;
    }
    return `<div class = "poster"></div>`
}

//fake qr code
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

//profile + points (Rm 1 = 1 point) + guest
function showProfile() {

    //guest: no profile, no points
    if (!isLoggedIn) {
        $("strip").innerHTML = `
        <div class="who">
            <b>Booking as a guest</b>
            <span>Log in or sign up to earn points</span>
        </div>
        <a class="button gold" href="login.html">Log in</a>`;
        return;
    }

    //logged in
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

    //show username, email and avatar
   $("username").textContent = me.username;
   $("userEmail").textContent = me.email;
   $("avatar").textContent = me.username.slice(0, 2).toUpperCase();

    // Apply profile icon colour
    $("avatar").style.backgroundColor = getProfileColor(me.username);
    $("avatar").style.color = "white";
    
    $("logoutBtn").onclick = function () {
        if (typeof logout === "function") {
            logout();
        } else {
            localStorage.removeItem("currentUser");
        }
        window.location.href = "home.html";
    };

}

//redeem points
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

    function close() { overlay.remove();}
    $("closeModal").onclick = close;
    overlay.onclick = function (e) {
        if (e.target === overlay) {close();}
    };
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
    let ticketHTML = "";

    for (const order of myOrders) {
        //skip orders that dont belong on the other tab
        if ((tab === "past") !== isPast(order)) {
            continue;
        }

        if (tab === "upcoming") {
            //full ticket card with fake qr
            ticketHTML += `
                <article class = "card order">
                    ${posterHTML(order)}
                    <div class = "order_body">
                        <span class = "status">Booked</span>
                        <h3>${order.movie}</h3>
                        <div class = "grid">
                            <div>
                                <small>Date and time</small>
                                <b>${(order.date)}, ${order.time}</b>
                            </div>

                            <div>
                                <small>Venue</small>
                                <b>${order.venue}</b>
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

                        <div class = "paid">
                            <span>Tickets paid</span>
                            <span>RM ${order.ticketTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <div class = "stub">
                        <div>${fakeQR(order.id)}<small>Scan at the entrance</small></div>
                        <div class = "stub_seats">Seats <b>${order.seats}</b></div>
                    </div>
                </article>
            `;
        }

        else {
            //small row for movie alr watched
            ticketHTML += `
                <div class = "card row">
                    ${posterHTML(order)}
                    <div class = "text">
                        <b>${order.movie}</b>
                        <span>Watched on ${order.date} ⋅ ${order.venue || "Cinema unavailable"}</span>
                    </div>
                </div>
            `;
        }
    }

//show past food orders only in the past tab
if (tab === "past") {

    let foodHistory = "";

     for (const order of myOrders) {

        const collected = collectedIds.includes(order.id);

        //only show collected orders or orders from past movies
        if (order.food.length === 0 || (!collected && !isPast(order))) {
            continue;
        }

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

        foodHistory += `
            <details class="card past_food">

                <summary class="past_food_header">

                    <div class="past_food_info">
                        <b>${order.movie}</b>
                        <span>${order.date}</span>
                    </div>

                    <span class="tag">
                        ${collected ? "Collected" : "Not collected"}
                    </span>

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

    let rewardHistory = "";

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

    // Past tickets empty message
    if (ticketHTML === "") {
        html += `
            <div class="card empty">
                No past tickets yet.
            </div>
        `;
    } else {
        html += ticketHTML;
    }

    // Past food and drinks
    html += `
        <h2>Past Food and Drinks</h2>
        ${foodHistory || '<div class="card empty">No past food or drinks yet.</div>'}
        ${rewardHistory}
    `;

} else {

    // Upcoming tickets
    html = ticketHTML;

    if (html === "") {
        html = `
            <div class="card empty">
                No upcoming tickets yet.
            </div>
        `;
    }
}

$("tickets").innerHTML = html;
}

$("upcomingBtn").onclick = function () {
    $("upcomingBtn").classList.add('active');
    $("pastBtn").classList.remove("active");

    //show upcoming sections
    $("ticketTitle").textContent = "Upcoming Tickets";
    $("foodSection").style.display = "block";
    $("reminderSection").style.display = "block";

    currentTab = "upcoming";
    showTickets("upcoming");
    showFood("upcoming");
};

$("pastBtn").onclick = function () {

    $("pastBtn").classList.add("active");
    $("upcomingBtn").classList.remove("active");
    $("ticketTitle").textContent = "Past Tickets";

    //hide upcoming-only sections
    $("foodSection").style.display = "none";
    $("reminderSection").style.display = "none";

    currentTab = "past"
    showTickets("past");
    showFood("past");
};

//food and drinks (upcoming orders only)
function showFood(tab = currentTab) {
    let active = "";

    for (const order of myOrders) {

        //only show food for upcoming movies that have not been collected
        const collected = collectedIds.includes(order.id);

        if (order.food.length === 0 || collected || isPast(order)) {
            continue;
        }

        let lines = "";

        //list each food item separately
        for (const item of order.food) {
            const lineTotal = item.qty * item.price;

            lines += `
                <div class="line">
                    <span>${item.qty} x ${item.name}</span>
                    <span>RM ${lineTotal.toFixed(2)}</span>
                </div>
            `;
        }

        active += `
            <div class="card food">

                <div class="food_top">
                    <div>
                        <b>Collect at the counter</b>
                        <span>Show your pickup code before the movie</span>
                    </div>

                    <div class="pickup">
                        Pickup code
                        <b>${order.pickup}</b>
                    </div>
                </div>

                ${lines}

                <div class="line total">
                    <span>Total</span>
                    <span>RM ${foodTotal(order).toFixed(2)}</span>
                </div>

                <div class="collect_row">
                    <button class="button gold collect_btn" type="button"
                            onclick="collectOrder('${order.id}')">
                        Collected
                    </button>
                </div>

            </div>
        `;
    }

    //uncollected free popcorn rewards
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

    if (active === "") {
        active = `<div class = "card empty">No food or drinks ordered.</div>`
    }

    if (history !== "") {
        history = `<h3 class = "history_title">Past food and drinks</h3>` + history;
    }


    $("food").innerHTML = active + history;
}

function collectOrder(id) {
    if (!confirm("Mark this order as collected?")) {return;}
    if (!collectedIds.includes(id)) {
        collectedIds.push(id);
    }
    saveJSON(userKey("collectedFood"), collectedIds);
    showFood();
}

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

//reminders: saved by movie.js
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

//called when remove is clicked
function removeReminder(index) {
    allReminders.splice(index, 1); //remove it from the list

    saveJSON(userKey("remindMovies"), allReminders); //save the shorter list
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
$("postBtn").onclick = function () {
    const message = $("message");
    const text = $("reviewText").value.trim();
    const movie = $("movieSelect").value;
    message.className = "error";

    if (!isLoggedIn) {
        message.textContent = "Please log in to review movies you've watched";
        return;
    }
    if (movie === "") {
        message.textContent = "Please select a movie you have watched";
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

    // uses the shared "reviews" array from reviews.js
    const already = reviews.some(r => r.username === me.username && r.movie === movie);
    if (already) {
        message.textContent = "You already reviewed this movie.";
        return;
    }

    const tags = [];
    document.querySelectorAll(".chip.on").forEach(function (chip) {
        tags.push(chip.textContent.trim());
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

    // reset the form
    rating = 0;
    for (const star of $("stars").children) {
        star.classList.remove("on");
    }
    document.querySelectorAll(".chip.on").forEach(function (chip) {
        chip.classList.remove("on");
    });
    $("reviewText").value = "";

    message.className = "success";
    message.textContent = "Review posted. Thank you!";

    // refresh the display
    displayAllReviews();
    if (currentReviewMovie !== "") {
        displayMovieReviews(currentReviewMovie);
    }
};


showProfile();
showComfirmation();
showTickets("upcoming");
showFood();
showReminders();
fillMovieDropdown();
window.getProfileColor = getProfileColor;