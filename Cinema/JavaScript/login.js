var loginButton = document.getElementById("loginBtn");

//saved users (same users key that signup.js uses)
function getUsers() {
    var saved = localStorage.getItem("users");
    if (saved === null) {
        return [];
    }
    return JSON.parse(saved);

}

function showError (fieldName, message) {
    document.getElementById(fieldName + "Error").textContent = message;
}

//show/ hide password
function togglePassword(inputID, buttonID) {
    var input = document.getElementById(inputID);
    var button = document.getElementById(buttonID);

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Hide";
    }

    else {
        input.type = "password";
        button.textContent = "Show";
    }
}


//error checking for login
function login() {
    var email = document.getElementById("loginEmail").value.trim().toLowerCase();
    var password = document.getElementById("loginPassword").value;
    var allGood = true;

    showError("loginEmail", "");
    showError("loginPassword", "");

    if (email === "") {
        showError("loginEmail", "Enter your email");
        allGood = false;
    }

    if (password === "") {
        showError("loginPassword", "Enter your password");
        allGood = false;
    }

    if (allGood === false) {
        return;
    }

    //look for matching user
    var users = getUsers();
    var found = null;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email && users[i].password === password) {
            found = users[i];
        }
    }

    //if no matching user: error message
    if (found === null) {
        showError("loginPassword", "Incorrect email or password. Please try again");
        return;
    }

    //save current logged-in user and go to home page
    localStorage.setItem("currentUser", found.email);
    window.location.href = "home.html";

}

//button click
loginButton.addEventListener("click", login);

document.getElementById("showLoginPassword").addEventListener("click", function() {
    togglePassword("loginPassword", "showLoginPassword");
});
