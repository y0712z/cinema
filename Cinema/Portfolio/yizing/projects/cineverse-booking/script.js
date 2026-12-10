(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);

  /* ---------------- sample data (replace with your real data) ---------------- */
  const HALLS = {
    dolby:   { name: "Dolby Atmos",     hint: "Object-based 3D sound all around you" },
    imax:    { name: "IMAX with Laser", hint: "Giant screen with 12-channel sound" },
    screenx: { name: "ScreenX",         hint: "Side-wall screens for a 270\u00b0 view" },
    junior:  { name: "Junior",          hint: "Kid-sized seats and a play area" },
    deluxe:  { name: "Deluxe",          hint: "Recliner seats with a fold-out table" },
    standard:{ name: "Standard",        hint: "Classic seating" }
  };
  const HALL_IDS = Object.keys(HALLS);
  const HALL_TABS = ["dolby", "imax", "screenx", "junior"]; // these four have logos

  const CINEMAS = [
    { id: "square",  name: "Sunway Square",  area: "Bandar Sunway, Petaling Jaya", halls: ["dolby", "screenx", "deluxe", "standard"] },
    { id: "pyramid", name: "Sunway Pyramid", area: "Bandar Sunway, Petaling Jaya", halls: ["imax", "junior", "standard"] }
  ];

  // age: Malaysian classification (U, P13, 16)
  const MOVIES = [
    { id: "midnight-run", title: "Midnight Run", genre: "Thriller", len: "2h 10m", mins: 130, rating: 4.7, lang: "English", age: "16",
      halls: ["imax", "dolby", "deluxe", "standard"], bg: "#B94654", sun: "#D4876A",
      about: "A night courier takes one last delivery across the city and finds out what is really in the bag." },
    { id: "the-last-lantern", title: "The Last Lantern", genre: "Drama", len: "1h 55m", mins: 115, rating: 4.5, lang: "Mandarin", age: "P13",
      halls: ["dolby", "deluxe", "standard"], bg: "#22305A", sun: "#E8B66A",
      about: "The keeper of a failing lighthouse has one winter left to prove the old coast still needs it." },
    { id: "echoes-of-gold", title: "Echoes of Gold", genre: "Adventure", len: "2h 20m", mins: 140, rating: 4.6, lang: "English", age: "P13",
      halls: ["screenx", "dolby", "deluxe", "standard"], bg: "#2A7F78", sun: "#F2E2C4",
      about: "Two rival explorers follow the same sound into a canyon that is said to hold a lost city." },
    { id: "neon-harbor", title: "Neon Harbor", genre: "Action", len: "2h 05m", mins: 125, rating: 4.4, lang: "Japanese", age: "16",
      halls: ["imax", "screenx", "deluxe", "standard"], bg: "#5B3A6E", sun: "#F29E9E",
      about: "A harbor pilot is the only one who can steer a stolen ship out of a city that never sleeps." },
    { id: "paper-moons", title: "Paper Moons", genre: "Romance", len: "1h 48m", mins: 108, rating: 4.3, lang: "Bahasa Melayu", age: "P13",
      halls: ["deluxe", "standard"], bg: "#8A5A2A", sun: "#F7D58B",
      about: "Two strangers trade notes folded into paper moons and slowly piece together one unfinished letter." },
    { id: "little-comet", title: "Little Comet", genre: "Family", len: "1h 35m", mins: 95, rating: 4.8, lang: "English", age: "U",
      halls: ["junior", "dolby", "standard"], bg: "#B94654", sun: "#D4876A",
      about: "A small comet that cannot stop giggling sets out to find its place in the night sky." }
  ];

  const REVIEWS = {
    "midnight-run": [
      { n: "Aisyah R.", s: 5, w: "2 days ago", t: "Tense from the first scene. The twist on the bridge had the whole hall gasping." },
      { n: "Daniel T.", s: 4, w: "5 days ago", t: "Stylish city at night and great pacing. The middle drags a little, but the ending pays off." },
      { n: "Priya N.", s: 5, w: "1 week ago", t: "Watched it in IMAX and the sound alone was worth it. Book the late show." },
      { n: "Hafiz M.", s: 4, w: "2 weeks ago", t: "Edge of my seat for two hours. Would watch the courier's next job." }
    ],
    "the-last-lantern": [
      { n: "Mei Ling", s: 5, w: "3 days ago", t: "Quiet, beautiful and honest. The lighthouse scenes are stunning on a big screen." },
      { n: "Jason K.", s: 4, w: "6 days ago", t: "Slow burn, but I cried at the end. Bring tissues." },
      { n: "Nurul A.", s: 4, w: "1 week ago", t: "Lovely performances. The Mandarin dialogue with subtitles was easy to follow." }
    ],
    "echoes-of-gold": [
      { n: "Kai Xin", s: 5, w: "1 day ago", t: "ScreenX made the canyon chase feel enormous. Great pick for a group outing." },
      { n: "Arjun S.", s: 4, w: "4 days ago", t: "Fun adventure with a clever puzzle. A bit long, but never boring." },
      { n: "Sofia L.", s: 5, w: "1 week ago", t: "The music is incredible. I want the soundtrack right now." }
    ],
    "neon-harbor": [
      { n: "Farah H.", s: 4, w: "2 days ago", t: "Non-stop action and gorgeous neon colours. IMAX is the way to go." },
      { n: "Wei Jie", s: 5, w: "5 days ago", t: "The harbor chase is the best action scene I have seen this year." },
      { n: "Daniel T.", s: 3, w: "1 week ago", t: "Looks amazing but the story is thin. Still a fun night out." }
    ],
    "paper-moons": [
      { n: "Nurul A.", s: 5, w: "3 days ago", t: "Sweet and funny, and the paper moons idea is so charming." },
      { n: "Hafiz M.", s: 4, w: "1 week ago", t: "Good date movie. The ending is a bit predictable but still lovely." },
      { n: "Mei Ling", s: 4, w: "2 weeks ago", t: "Warm and cosy. Great chemistry between the two leads." }
    ],
    "little-comet": [
      { n: "Priya N.", s: 5, w: "1 day ago", t: "My kids laughed the whole time. The Junior hall made it even better." },
      { n: "Aisyah R.", s: 5, w: "4 days ago", t: "Adorable and surprisingly moving. Adults will enjoy it too." },
      { n: "Jason K.", s: 4, w: "1 week ago", t: "Colourful and fun. The little comet steals every scene." },
      { n: "Sofia L.", s: 5, w: "2 weeks ago", t: "Perfect family movie. We are going again this weekend." }
    ]
  };

  const SORTS = [
    { v: "popular", l: "Featured" },
    { v: "rating", l: "Top rated" },
    { v: "az", l: "A to Z" },
    { v: "short", l: "Shortest first" }
  ];

  const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
  const GROUPS = [
    { key: "lang", label: "Language", opts: () => uniq(MOVIES.map((m) => m.lang)).map((v) => ({ v: v, l: v })) },
    { key: "age", label: "Age rating", hint: "U: all ages. P13: under 13 needs a parent or guardian. 16: 16 and above.",
      opts: () => ["U", "P13", "16"].map((v) => ({ v: v, l: v })) },
    { key: "genre", label: "Genre", opts: () => uniq(MOVIES.map((m) => m.genre)).map((v) => ({ v: v, l: v })) },
    { key: "cinema", label: "Cinema", opts: () => CINEMAS.map((c) => ({ v: c.id, l: c.name })) }
  ];

  /* ---------------- dates (today and the next two days) ---------------- */
  const DAYS = [0, 1, 2].map((i) => {
    const d = new Date(Date.now() + i * 86400000);
    const wd = d.toLocaleDateString("en-GB", { weekday: "short" });
    const dm = d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    return { wd: i === 0 ? "Today" : wd, d: dm, long: wd + " " + dm };
  });

  /* ---------------- sample showtimes: every film/cinema/hall/day differs ---------------- */
  const SLOTS = ["10:30 AM", "1:00 PM", "3:45 PM", "6:15 PM", "9:00 PM", "11:30 PM"];
  function hash() {
    let h = 2166136261;
    for (let i = 0; i < arguments.length; i++) { h ^= arguments[i] + 1; h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function timesFor(mi, ci, hallId, di) {
    const hi = HALL_IDS.indexOf(hallId);
    let out = [];
    SLOTS.forEach((t, si) => {
      const h = hash(mi, ci, hi, di, si);
      if (h % 3 === 0) return;
      const r = (h >>> 4) % 8;
      out.push([t, r === 0 ? "s" : r < 3 ? "f" : "a"]);
    });
    if (out.length < 2) out = [[SLOTS[3], "a"], [SLOTS[4], "f"]];
    return out;
  }
  const LABEL = { a: "Available", f: "Selling fast", s: "Sold out" };
  const CLS = { a: "available", f: "fast", s: "sold" };

  const DETAILS = {
    square: {
      about: "Right next to Sunway University. The Indulge lounge looks out over the mall, and the halls include Deluxe recliners and Dolby Atmos sound.",
      address: ["Sunway Square Mall", "Next to Sunway University", "Sunway City, Selangor"],
      map: "https://www.google.com/maps/search/?api=1&query=TGV+Sunway+Square",
      halls: ["Dolby Atmos", "ScreenX", "Deluxe", "Indulge lounge"]
    },
    pyramid: {
      about: "A big, busy cinema with an IMAX with Laser hall, an Indulge lounge, and a Junior hall with its own play area for kids.",
      address: ["Level R, Sunway Pyramid Shopping Centre", "No. 3, Jalan PJS 11/15", "Bandar Sunway, Petaling Jaya"],
      map: "https://www.google.com/maps/dir/?api=1&destination=3.07341%2C101.60759",
      halls: ["IMAX with Laser", "Junior", "Indulge lounge"]
    }
  };
  const HOURS = [["Monday \u2013 Thursday", "10:00 AM \u2013 12:00 AM"], ["Friday \u2013 Sunday", "10:00 AM \u2013 1:00 AM"]];

  /* ---------------- state ---------------- */
  const st = {
    view: "home",
    q: "", f: { lang: [], age: [], genre: [], cinema: [] }, sort: "popular", hall: "all", panel: false,
    movie: 0, cinema: 0, day: 0, pick: null,
    mine: {}, formOpen: false, showAll: false, stars: 0
  };

  const cinemaHas = (c, m) => c.halls.some((h) => m.halls.indexOf(h) >= 0);

  function matches(m) {
    if (st.q) {
      const hay = (m.title + " " + m.genre + " " + m.lang + " " + m.age).toLowerCase();
      if (hay.indexOf(st.q) < 0) return false;
    }
    if (st.f.lang.length && st.f.lang.indexOf(m.lang) < 0) return false;
    if (st.f.age.length && st.f.age.indexOf(m.age) < 0) return false;
    if (st.f.genre.length && st.f.genre.indexOf(m.genre) < 0) return false;
    if (st.f.cinema.length && !CINEMAS.some((c) => st.f.cinema.indexOf(c.id) >= 0 && cinemaHas(c, m))) return false;
    if (st.hall !== "all" && m.halls.indexOf(st.hall) < 0) return false;
    return true;
  }
  function visible() {
    const list = MOVIES.filter(matches);
    if (st.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (st.sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (st.sort === "short") list.sort((a, b) => a.mins - b.mins);
    return list;
  }
  const filterCount = () => st.f.lang.length + st.f.age.length + st.f.genre.length + st.f.cinema.length + (st.sort !== "popular" ? 1 : 0);

  /* ---------------- HOME: filter panel ---------------- */
  function buildPanel() {
    const p = $("filters");
    let h = '<div class="fgrid">';
    GROUPS.forEach((g) => {
      h += '<div class="fgroup"><h3>' + g.label + "</h3>" + (g.hint ? '<p class="fhint">' + g.hint + "</p>" : "") + '<div class="chiprow">';
      g.opts().forEach((o) => {
        h += '<button type="button" class="chip" data-g="' + g.key + '" data-v="' + o.v + '" aria-pressed="false">' + o.l + "</button>";
      });
      h += "</div></div>";
    });
    h += '<div class="fgroup"><h3>Sort by</h3><div class="chiprow">';
    SORTS.forEach((s) => { h += '<button type="button" class="chip" data-g="sort" data-v="' + s.v + '" aria-pressed="false">' + s.l + "</button>"; });
    h += '</div></div></div><div class="ffoot"><button type="button" class="link" id="resetAll">Reset all</button><button type="button" class="btn-gold" id="applyBtn"></button></div>';
    p.innerHTML = h;
    p.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (c) {
        const g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
        if (g === "sort") st.sort = v;
        else { const a = st.f[g], i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); }
        renderHome();
      } else if (e.target.id === "resetAll") { resetAll(); }
      else if (e.target.id === "applyBtn") { st.panel = false; renderHome(); }
    });
  }
  function resetAll() {
    st.f = { lang: [], age: [], genre: [], cinema: [] }; st.sort = "popular"; st.hall = "all"; st.q = "";
    $("search").value = ""; renderHome();
  }
  function syncPanel() {
    const p = $("filters");
    p.hidden = !st.panel;
    $("filterBtn").setAttribute("aria-expanded", String(st.panel));
    Array.prototype.forEach.call(p.querySelectorAll(".chip"), (c) => {
      const g = c.getAttribute("data-g"), v = c.getAttribute("data-v");
      const on = g === "sort" ? st.sort === v : st.f[g].indexOf(v) >= 0;
      c.setAttribute("aria-pressed", String(on));
    });
    const n = filterCount();
    const badge = $("filterCount");
    badge.hidden = n === 0; badge.textContent = n;
  }

  /* ---------------- HOME: hall type tabs ---------------- */
  function buildTabs() {
    const nav = $("htabs");
    nav.innerHTML = "";
    const all = document.createElement("button");
    all.type = "button"; all.className = "htab all"; all.setAttribute("data-hall", "all");
    all.innerHTML = "<span>All halls</span>";
    nav.appendChild(all);
    HALL_TABS.forEach((id) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "htab"; b.setAttribute("data-hall", id);
      b.setAttribute("aria-label", HALLS[id].name);
      b.innerHTML = LOGOS[id];
      nav.appendChild(b);
    });
    nav.addEventListener("click", (e) => {
      const b = e.target.closest(".htab");
      if (!b) return;
      const id = b.getAttribute("data-hall");
      st.hall = st.hall === id ? "all" : id;
      renderHome();
    });
  }
  function syncTabs() {
    Array.prototype.forEach.call($("htabs").children, (b) => {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-hall") === st.hall));
    });
  }

  /* ---------------- HOME: active chips + gallery ---------------- */
  function renderActive() {
    const el = $("active");
    const items = [];
    if (st.hall !== "all") items.push({ g: "hall", v: st.hall, l: HALLS[st.hall].name });
    ["lang", "age", "genre", "cinema"].forEach((g) => {
      st.f[g].forEach((v) => {
        const l = g === "cinema" ? CINEMAS.filter((c) => c.id === v)[0].name : g === "age" ? "Rated " + v : v;
        items.push({ g: g, v: v, l: l });
      });
    });
    if (st.sort !== "popular") items.push({ g: "sort", v: "popular", l: "Sort: " + SORTS.filter((s) => s.v === st.sort)[0].l });
    el.hidden = items.length === 0;
    el.innerHTML = items.map((i) => '<button type="button" class="achip" data-g="' + i.g + '" data-v="' + i.v + '">' + i.l + ' <span aria-hidden="true">\u00d7</span><span class="sr">remove</span></button>').join("") +
      (items.length ? '<button type="button" class="link" id="clearAll">Clear all</button>' : "");
    Array.prototype.forEach.call(el.querySelectorAll(".achip"), (b) => {
      b.onclick = () => {
        const g = b.getAttribute("data-g"), v = b.getAttribute("data-v");
        if (g === "hall") st.hall = "all";
        else if (g === "sort") st.sort = "popular";
        else st.f[g].splice(st.f[g].indexOf(v), 1);
        renderHome();
      };
    });
    const ca = $("clearAll"); if (ca) ca.onclick = resetAll;
  }
  function posterSVG(m) {
    return '<svg viewBox="0 0 184 165" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="184" height="165" fill="' + m.bg +
      '"/><circle cx="92" cy="55" r="37" fill="' + m.sun + '"/><polygon points="0,165 51,83 88,136 126,63 184,165" fill="#0F0F17"/></svg>';
  }
  function renderGallery() {
    const list = visible();
    $("count").textContent = list.length + (list.length === 1 ? " movie" : " movies");
    $("applyBtn").textContent = "Show " + list.length + (list.length === 1 ? " movie" : " movies");
    $("gallery").innerHTML = list.length ? list.map((m) =>
      '<a class="card" href="#' + m.id + '"><div class="art">' + posterSVG(m) + '<span class="age">' + m.age + "</span></div>" +
      "<h3>" + m.title + '</h3><div class="meta"><span>' + m.genre + " \u00b7 " + m.len + "</span><b>\u2605 " + m.rating.toFixed(1) + "</b></div>" +
      '<div class="sub">' + m.lang + "</div></a>").join("") :
      '<div class="none"><p>No movies match your search and filters.</p><button type="button" class="btn-gold" id="noneReset">Clear search and filters</button></div>';
    const nr = $("noneReset"); if (nr) nr.onclick = resetAll;
  }
  function renderHome() { syncTabs(); syncPanel(); renderActive(); renderGallery(); }

  /* ---------------- BOOKING ---------------- */
  const stars = (n) => { let s = ""; for (let i = 1; i <= 5; i++) s += '<span class="' + (i <= n ? "on" : "off") + '">\u2605</span>'; return s; };

  function renderMovie() {
    const m = MOVIES[st.movie];
    const poster = $("poster");
    poster.style.setProperty("--p-bg", m.bg); poster.style.setProperty("--p-sun", m.sun);
    poster.setAttribute("aria-label", m.title + " poster");
    $("filmTitle").textContent = m.title;
    $("filmMeta").textContent = m.genre + " \u00b7 " + m.len + " \u00b7 \u2605 " + m.rating.toFixed(1);
    $("filmTags").innerHTML = '<span class="tag">' + m.lang + '</span><span class="tag">Rated ' + m.age + "</span>" +
      m.halls.filter((h) => HALL_TABS.indexOf(h) >= 0).map((h) => '<span class="tag alt">' + HALLS[h].name + "</span>").join("");
    $("filmAbout").textContent = m.about;
    document.title = "Book " + m.title + " \u00b7 Cineverse";
  }

  function renderReviews() {
    const m = MOVIES[st.movie];
    const base = REVIEWS[m.id] || [];
    const mine = st.mine[m.id] || [];
    const all = mine.concat(base);
    const total = 90 + (hash(st.movie, 7) % 120) + mine.length;
    // spread of star counts around the rating
    const w = [5, 4, 3, 2, 1].map((k) => Math.exp(-Math.pow(k - m.rating, 2) / 0.9));
    const sw = w.reduce((a, b) => a + b, 0);
    const dist = w.map((x) => Math.round((x / sw) * 100));
    const shown = all;
    let h = '<div class="rvhead"><h2>Reviews</h2><div class="rvctl"><button type="button" class="arrow" id="rvPrev" aria-label="Previous reviews">\u2039</button><button type="button" class="arrow" id="rvNext" aria-label="Next reviews">\u203a</button><button type="button" class="link" id="writeBtn" aria-expanded="' + st.formOpen + '">' + (st.formOpen ? "Cancel" : "Write a review") + "</button></div></div>";
    h += '<div class="rvgrid"><div class="rvsum"><div class="score">' + m.rating.toFixed(1) + '</div><div class="rvstars" aria-label="' + m.rating.toFixed(1) + ' out of 5">' + stars(Math.round(m.rating)) + '</div><div class="rvcount">' + total + " reviews</div>";
    h += '<div class="bars">' + dist.map((p, i) => '<div class="barrow"><span>' + (5 - i) + '\u2605</span><div class="track"><i style="width:' + p + '%"></i></div><span>' + p + "%</span></div>").join("") + "</div></div>";
    h += '<div class="rvmain">';
    if (st.formOpen) {
      h += '<form class="rvform" id="rvForm" novalidate><h3>Your review of ' + m.title + '</h3><div class="starpick" role="radiogroup" aria-label="Your rating">' +
        [1, 2, 3, 4, 5].map((i) => '<button type="button" role="radio" class="sp' + (i <= st.stars ? " on" : "") + '" data-s="' + i + '" aria-checked="' + (st.stars === i) + '" aria-label="' + i + ' star' + (i > 1 ? "s" : "") + '">\u2605</button>').join("") +
        '</div><input id="rvName" type="text" placeholder="Your name (optional)" maxlength="30" aria-label="Your name"><textarea id="rvText" rows="3" maxlength="300" placeholder="What did you think?" aria-label="Your review"></textarea>' +
        '<p class="rverr" id="rvErr" hidden></p><div class="rvbtns"><button type="submit" class="btn-gold">Post review</button></div><p class="note">Sample page: reviews you add are not saved after you leave.</p></form>';
    }
    h += '<div class="rvlist" id="rvList" tabindex="0" aria-label="Reviews, scroll sideways">' + shown.map((r) =>
      '<article class="rvcard"><div class="rvtop"><span class="av" style="background:' + ["#B94654", "#2A7F78", "#5B3A6E", "#8A5A2A", "#22305A"][hash(r.n.length, r.s) % 5] + '">' + r.n.charAt(0) + '</span><div><b>' + r.n + '</b><small>' + r.w + '</small></div><span class="rvs" aria-label="' + r.s + ' out of 5">' + stars(r.s) + "</span></div><p>" + r.t + "</p></article>").join("") + "</div>";
    h += "</div></div>";
    $("reviews").innerHTML = h;

    $("writeBtn").onclick = () => { st.formOpen = !st.formOpen; st.stars = 0; renderReviews(); if (st.formOpen) $("rvText").focus(); };
    const list = $("rvList"), step = () => Math.min(320, list.clientWidth * 0.85);
    $("rvPrev").onclick = () => list.scrollBy({ left: -step(), behavior: "smooth" });
    $("rvNext").onclick = () => list.scrollBy({ left: step(), behavior: "smooth" });
    const form = $("rvForm");
    if (form) {
      Array.prototype.forEach.call(form.querySelectorAll(".sp"), (b) => {
        b.onclick = () => {
          st.stars = +b.getAttribute("data-s");
          Array.prototype.forEach.call(form.querySelectorAll(".sp"), (x) => {
            const n = +x.getAttribute("data-s"); x.classList.toggle("on", n <= st.stars); x.setAttribute("aria-checked", String(n === st.stars));
          });
        };
      });
      form.onsubmit = (e) => {
        e.preventDefault();
        const text = $("rvText").value.trim(), err = $("rvErr");
        if (!st.stars || text.length < 5) {
          err.hidden = false; err.textContent = !st.stars ? "Please choose a star rating." : "Please write a few words about the movie."; return;
        }
        (st.mine[m.id] = st.mine[m.id] || []).unshift({ n: $("rvName").value.trim() || "You", s: st.stars, w: "Just now", t: text });
        st.formOpen = false; st.stars = 0; st.showAll = false;
        renderReviews(); toast("Thanks! Your review was added.");
      };
    }
  }

  function renderDates() {
    const el = $("dates"); el.innerHTML = "";
    DAYS.forEach((d, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "date"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", String(i === st.day));
      b.innerHTML = "<small>" + d.wd + "</small><b>" + d.d + "</b>";
      b.onclick = () => { st.day = i; st.pick = null; renderBooking(false); };
      el.appendChild(b);
    });
  }
  function renderCinemas() {
    const m = MOVIES[st.movie];
    const el = $("cinemas"); el.innerHTML = "";
    CINEMAS.forEach((c, i) => {
      const has = cinemaHas(c, m);
      const li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.className = "cinema"; b.setAttribute("aria-pressed", String(i === st.cinema)); b.disabled = !has;
      b.innerHTML = "<strong>" + c.name + "</strong><span>" + (has ? c.area : "Not showing this film") + "</span>";
      b.onclick = () => { st.cinema = i; st.pick = null; renderBooking(false); };
      li.appendChild(b); el.appendChild(li);
    });
  }
  function renderTimes() {
    const m = MOVIES[st.movie], c = CINEMAS[st.cinema];
    $("cinemaTitle").textContent = "Klang Valley \u2013 " + c.name;
    const el = $("formats"); el.innerHTML = "";
    c.halls.filter((h) => m.halls.indexOf(h) >= 0).forEach((h) => {
      const sec = document.createElement("div"); sec.className = "format";
      sec.innerHTML = "<h3>" + HALLS[h].name + "</h3><p class='hint'>" + HALLS[h].hint + "</p>";
      const wrap = document.createElement("div"); wrap.className = "times";
      timesFor(st.movie, st.cinema, h, st.day).forEach((t, ti) => {
        const key = st.movie + "-" + st.cinema + "-" + h + "-" + ti + "-" + st.day;
        const b = document.createElement("button");
        b.type = "button"; b.className = "time " + CLS[t[1]];
        b.setAttribute("aria-pressed", String(!!st.pick && st.pick.key === key));
        b.setAttribute("aria-label", t[0] + ", " + HALLS[h].name + ", " + LABEL[t[1]]);
        b.innerHTML = t[0] + "<small>" + LABEL[t[1]] + "</small>";
        if (t[1] === "s") b.disabled = true;
        else b.onclick = () => {
          st.pick = st.pick && st.pick.key === key ? null : { key: key, time: t[0], format: HALLS[h].name };
          renderTimes(); renderBar();
        };
        wrap.appendChild(b);
      });
      sec.appendChild(wrap); el.appendChild(sec);
    });
  }
  function renderDetails() {
    const c = CINEMAS[st.cinema], d = DETAILS[c.id];
    $("details").innerHTML =
      "<h2>About " + c.name + "</h2><p class='lead'>" + d.about + "</p><div class='dgrid'>" +
      "<div class='dcard'><h3>Address</h3><p>" + d.address.join("<br>") + "</p><a class='maplink' href='" + d.map + "' target='_blank' rel='noopener'>Open in Maps</a></div>" +
      "<div class='dcard'><h3>Operating hours</h3><table class='hours'>" + HOURS.map((h) => "<tr><td>" + h[0] + "</td><td>" + h[1] + "</td></tr>").join("") +
      "</table><p class='note'>Hours can change on public holidays. Confirm with the cinema before you go.</p></div>" +
      "<div class='dcard'><h3>Halls and features</h3><ul class='chips'>" + d.halls.map((h) => "<li>" + h + "</li>").join("") + "</ul></div></div>";
  }
  function renderBar() {
    const bar = $("bar");
    if (!st.pick || st.view !== "booking") { bar.classList.remove("show"); return; }
    $("sumTitle").textContent = MOVIES[st.movie].title + " \u00b7 " + st.pick.time;
    $("sumMeta").textContent = CINEMAS[st.cinema].name + " \u00b7 " + st.pick.format + " \u00b7 " + DAYS[st.day].long;
    bar.classList.add("show");
  }
  function renderBooking(full) {
    if (full !== false) { renderMovie(); renderReviews(); }
    renderDates(); renderCinemas(); renderTimes(); renderDetails(); renderBar();
  }

  /* ---------------- routing: #movies = home, #<movie-id> = booking page ---------------- */
  function showHome() {
    st.view = "home"; st.pick = null; st.panel = false;
    $("viewHome").hidden = false; $("viewBooking").hidden = true;
    $("searchWrap").hidden = false; $("backLink").hidden = true;
    document.title = "Cineverse \u00b7 Movies";
    renderHome(); renderBar();
  }
  function openBooking(i) {
    if (st.movie !== i) { st.pick = null; st.formOpen = false; st.showAll = false; st.stars = 0; }
    st.movie = i;
    const m = MOVIES[i];
    const ok = CINEMAS.map((c, ci) => ci).filter((ci) => cinemaHas(CINEMAS[ci], m));
    let pick = null;
    if (st.hall !== "all") pick = ok.filter((ci) => CINEMAS[ci].halls.indexOf(st.hall) >= 0)[0];
    if (pick == null && st.f.cinema.length) pick = ok.filter((ci) => st.f.cinema.indexOf(CINEMAS[ci].id) >= 0)[0];
    if (pick == null) pick = ok.indexOf(st.cinema) >= 0 ? st.cinema : ok[0];
    st.cinema = pick;
    st.view = "booking";
    $("viewHome").hidden = true; $("viewBooking").hidden = false;
    $("searchWrap").hidden = true; $("backLink").hidden = false;
    renderBooking(true);
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const i = MOVIES.map((m) => m.id).indexOf(h);
    if (i >= 0) openBooking(i); else showHome();
    window.scrollTo(0, 0);
  }

  function toast(msg) {
    const t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, 3500);
  }

  /* ---------------- wire up ---------------- */
  buildPanel(); buildTabs();
  $("search").addEventListener("input", (e) => { st.q = e.target.value.trim().toLowerCase(); renderHome(); });
  $("filterBtn").addEventListener("click", () => { st.panel = !st.panel; syncPanel(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && st.panel) { st.panel = false; syncPanel(); $("filterBtn").focus(); } });
  $("clear").onclick = () => { st.pick = null; renderTimes(); renderBar(); };
  $("go").onclick = () => { if (st.pick) toast("Seat selection opens next for " + st.pick.time + " at " + CINEMAS[st.cinema].name + "."); };
  $("jumpBook").onclick = () => { $("showtimes").scrollIntoView({ behavior: "smooth" }); };
  $("theme").onclick = function () {
    const root = document.documentElement, dark = root.getAttribute("data-theme") === "dark";
    root.setAttribute("data-theme", dark ? "light" : "dark");
    this.textContent = dark ? "Dark mode" : "Light mode";
    this.setAttribute("aria-label", dark ? "Switch to dark mode" : "Switch to light mode");
  };
  window.addEventListener("hashchange", route);
  route();
})();
