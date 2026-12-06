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
    "Mission: Impossible-Dead Reckoing": "../Images/Movies/now_showing/mission_impossible_poster.jpg",
    "The Shadow's Edge": "../Images/Movies/now_showing/shadow_eddge.jpg",
    "Resident Evil": "../Images/Movies/now_showing/resident_evil_poster.jpg",
    "Inside Out 2": "../Images/Movies/now_showing/inside_out.jpg",
    "Minions & Monsters": "../Images/Movies/now_showing/minions.jpg",
    "Toy Story 5": "../Images/Movies/now_showing/toy_story_poster.jpg",
    "Dear You": "../Images/Movies/now_showing/dear_you.jpg",
    "Hi Mom": "../Images/Movies/now_showing/hi_mom.webp",
    "My Love": "../Images/Movies/now_showing/my_love.webp",
    "Sunshine Women's Choir": "../Images/Movies/now_showing/sunshine_women_choir.jpg",
    "Clayface": "../Images/Movies/now_showing/clayface.webp",
    "Obsession": "../Images/Movies/now_showing/obession.jpg"
};

//  DEMO ONLY SECTION (for testing purpose only)
const demoMode = new URLSearchParams(window.location.search).get("demo"); //user, guest or null
const isDemo = (demoMode === "user" || demoMode === "guest");

function makeDemodata(kind) {
    const spiderMan = {
        movie: "Spider-Man: Brand New Day",
        date: "2026-12-07", 
        time: "9:15 PM",
        cinema: "Sunway Pyramid",
        hall: "IMAX with laser", 
        seats: "H&, H8",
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
                username: "drjavid",
                movie: "Inside Out 2",
                date: "2026-12-12",
                time: "3:30 PM",
                cinema: "Sunway Pyramid",
                hall: "Hall 5",
                seats: "C3",
                ticketTotal: "19",
                food: [],
            },
            
            {
                username: "drjavid",
                movie: "Toy Story 5",
                date: "2026-11-28",
                time: "7:00 PM",
                cinema: "Sunway Square",
                hall: "Hall 3",
                seats: "D4",
                ticketTotal: "19",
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
    const demo = makeDemodata(demoMode);    //fake data, kept in memory only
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
function formatDate(dataText) {
    return new Date(dateText).toLocaleDateString("en-GB", {
        weekday: "short", day: "numeric", month: "short"
    });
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
        squares += `i class="${isBlack ? "black" : ""}"></i>`;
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
}



showProfile();
showComfirmation();
showTickets("upcoming");
showFood();
showReminders();
fillMovieDropdown();
