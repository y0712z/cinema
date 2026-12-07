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

//reset password
function showReset() {
    document.getElementById("loginForm").hidden = true;
    document.getElementById("resetForm").hidden = false;

    //pre-fill the email if they already typed it
    document.getElementById("resetEmail").value = document.getElementById("loginEmail").value.trim();
}

function showLogin() {
    document.getElementById("resetForm").hidden = true;
    document.getElementById("loginForm").hidden = false;

    document.getElementById("resetPassword").value = "";
    document.getElementById("resetConfirm").value = "";
    showError("resetEmail", "");
    showError("resetPassword", "");
    showError("resetConfirm", "");
}

function resetPassword() {
    var email = document.getElementById("resetEmail").value.trim().toLowerCase();
    var newPassword = document.getElementById("resetPassword").value;
    var confirm = document.getElementById("resetConfirm").value;
    var allGood = true;

    showError("resetEmail", "");
    showError("resetPassword", "");
    showError("resetConfirm", "");

    if (email === "") {
        showError("resetEmail", "Enter your email");
        allGood = false;
    }

    if (newPassword.length < 8) {
        showError("resetPassword", "Use at least 8 characters");
        allGood = false;
    }

    if (confirm !== newPassword || confirm === "") {
        showError("resetConfirm", "Passwords do not match");
        allGood = false;
    }

    if (allGood === false) {
        return;
    }

    //find the account
    var users = getUsers();
    var index = -1;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            index = i;
        }
    }

    if (index === -1) {
        showError("resetEmail", "No account found with this email");
        return;
    }

    //save the new password
    users[index].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));

    //back to login with a success message
    showLogin();
    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginSuccess").textContent = "Password updated. Please log in with your new password.";
}

//buttons
document.getElementById("backToLogin").addEventListener("click", showLogin);
document.getElementById("resetBtn").addEventListener("click", resetPassword);

document.getElementById("showResetPassword").addEventListener("click", function () {
    togglePassword("resetPassword", "showResetPassword");
});

document.getElementById("showResetConfirm").addEventListener("click", function () {
    togglePassword("resetConfirm", "showResetConfirm");
});

document.getElementById("forgotLink").addEventListener("click", function (event) {
    event.preventDefault();
    document.getElementById("loginSuccess").textContent = "";
    showReset();
});