// 1. Store Hall Information
var halls = [
    {
        key: "Dolby",
        name: "DOLBY",
        type: "PREMIUM",
        price: "RM 15",
        facilities1: "Dolby Atmos",
        facilities2: "Dolby Vision",
        facilities3: "Recliner seats",
        image: "../Images/Halls/dolby.png"
    },
    {
        key: "Junior",
        name: "JUNIOR",
        type: "FAMILY",
        price: "RM 5",
        facilities1: "Kid-sized seats",
        facilities2: "Playful",
        facilities3: "Family friendly",
        image: "../Images/Halls/junior.png"
    },
    {
        key: "IMAX",
        name: "IMAX",
        type: "GIANT SCREEN",
        price: "RM18",
        facilities1: "Big Screen",
        facilities2: "Powerful sound",
        facilities3: "Laser projection",
        image: "../Images/Halls/imax.png"
    },
    {
        key: "ScreenX",
        name: "SCREEN X",
        type: "PANORAMIC",
        price: "RM 18",
        facilities1: "270° screen",
        facilities2: "Surround Audio",
        facilities3: "Side-wall visuals",
        image: "../Images/Halls/screen_x.png"
    }
];


// 2. Display Halls Based on Selected Type
function showHalls(type) {
    var html = "";

    for (var i = 0; i < halls.length; i++) {
        var h = halls[i];

        // Check whether hall matches selected type
        if (type === "all" || h.type.toLowerCase() === type) {

            // Generate hall information and layout
            html +=
                '<div class="halls_section">' +

                    '<div class="poster">' +
                        '<img src="' + h.image + '" alt="' + h.name + '">' +
                    '</div>' +

                    '<h5 class="hall_type">' + h.type + '</h5>' +

                    '<h2>' + h.name + '</h2>' +

                    '<div class="hall_facilities">' +
                        '<h6>' + h.facilities1 + '</h6>' +
                        '<h6>' + h.facilities2 + '</h6>' +
                        '<h6>' + h.facilities3 + '</h6>' +
                    '</div>' +

                    '<div class="price">' +
                        '<h5>Tickets from</h5>' +
                        '<h4>' + h.price + '</h4>' +
                    '</div>' +

                    '<div class="hall_button">' +
                        '<button class="book" data-index="' + i + '">' +
                            '<b>Book now</b>' +
                        '</button>' +
                    '</div>' +

                '</div>';
        }
    }

    // Display generated halls on the page
    document.getElementById("halls-list").innerHTML = html;
}


// 3. Display All Halls When Page Loads
showHalls("all");


// 4. Hall Book Button
document.getElementById("halls-list").addEventListener("click", function (e) {

    // Find the clicked button
    var btn = e.target.closest("button");

    if (!btn) return;

    // Get selected hall information
    var hall = halls[btn.dataset.index];

    // Redirect to Movies Page with selected hall
    if (btn.classList.contains("book")) {
        window.location.href = "movies.html?hall=" + hall.key;
    }
});
