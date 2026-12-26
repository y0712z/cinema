var loginButton = document.getElementById("loginBtn");

// Demo email verification
var demoVerificationCode = "123456";
var resetVerified = false;
var verifiedEmail = "";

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

// Show reset password form
function showReset() {

    var email = document.getElementById("loginEmail").value.trim().toLowerCase();

    // Check whether email is entered
    if (email === "") {

        document.getElementById("loginSuccess").textContent =
            "Please enter your email address first.";

        return;
    }

    // Hide login and show reset form
    document.getElementById("loginForm").hidden = true;
    document.getElementById("resetForm").hidden = false;

    // Automatically load email from login
    document.getElementById("resetEmail").value = email;

    document.getElementById("sendCodeBtn").hidden = false;

    // Hide password section until verified
    document.getElementById("newPasswordSection").hidden = true;

    // Reset verification status
    resetVerified = false;
    verifiedEmail = "";

    // Clear previous errors
    showError("resetEmail", "");
    showError("resetPassword", "");
    showError("resetConfirm", "");
}

// Send demo verification code
function sendVerificationCode() {

    var email = document.getElementById("resetEmail").value.trim().toLowerCase();
    showError("resetEmail", "");

    // Check whether account exists
    var users = getUsers();
    var found = false;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            found = true;
            break;
        }
    }

    if (!found) {
        showError("resetEmail", "No account found with this email");
        return;
    }

    // Save email for verification
    verifiedEmail = email;

    // Clear previous verification input and error
    document.getElementById("verificationCode").value = "";
    showError("verification", "");

    // Show verification popup
    document.getElementById("verificationPopup").hidden = false;
}

// Verify demo code
function verifyCode() {

    var code = document.getElementById("verificationCode").value.trim();
    showError("verification", "");

    if (code === "") {
        showError("verification", "Enter the verification code");
        return;
    }

    if (code !== demoVerificationCode) {
        showError("verification", "Incorrect verification code. Please try again.");
        return;
    }

    // Verification successful
    resetVerified = true;

    // Close popup
    document.getElementById("verificationPopup").hidden = true;

    // Hide Send Verification Code button
    document.getElementById("sendCodeBtn").hidden = true;

    // Show new password section
    document.getElementById("newPasswordSection").hidden = false;

}

function showLogin() {

    document.getElementById("resetForm").hidden = true;
    document.getElementById("loginForm").hidden = false;

    // Clear password fields
    document.getElementById("resetPassword").value = "";
    document.getElementById("resetConfirm").value = "";

    // Hide password section
    document.getElementById("newPasswordSection").hidden = true;

    // Close verification popup
    document.getElementById("verificationPopup").hidden = true;
    document.getElementById("sendCodeBtn").hidden = false;

    // Reset verification
    resetVerified = false;
    verifiedEmail = "";

    // Clear errors
    showError("resetEmail", "");
    showError("resetPassword", "");
    showError("resetConfirm", "");
}

// Reset password
function resetPassword() {

    var email = document.getElementById("resetEmail").value.trim().toLowerCase();
    var newPassword = document.getElementById("resetPassword").value;
    var confirm = document.getElementById("resetConfirm").value;
    var allGood = true;

    showError("resetEmail", "");
    showError("resetPassword", "");
    showError("resetConfirm", "");

    // Check email verification
    if (!resetVerified || email !== verifiedEmail) {
        showError("resetEmail", "Please verify your email first");
        return;
    }

    // Stronger password (min 8 + number + symbol + uppercase + lowercase)
    if (newPassword.length < 8) {
        showError("resetPassword", "Use at least 8 characters");
        allGood = false;
    }

    else if (!/[0-9]/.test(newPassword)) {
        showError("resetPassword", "Add at least one number");
        allGood = false;
    }
    
    else if (!/[!@#$%^&*(),.?":{}|<>_\-+=/\\[\]~`;' ]/.test(newPassword)) {
        showError("resetPassword", "Add at least one symbol");
        allGood = false;
    }

    else if (!/[A-Z]/.test(newPassword)) {
        showError("resetPassword", "Add at least one uppercase letter");
        allGood = false;
    }

    else if (!/[a-z]/.test(newPassword)) {
        showError("resetPassword", "Add at least one lowercase letter");
        allGood = false;
    }

    // Check password confirmation
    if (confirm !== newPassword || confirm === "") {
        showError("resetConfirm", "Passwords do not match");
        allGood = false;
    }

    if (allGood === false) {
        return;
    }

    // Find the account
    var users = getUsers();
    var index = -1;

    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            index = i;
            break;
        }
    }

    if (index === -1) {
        showError("resetEmail", "No account found with this email");
        return;
    }

    // Save new password
    users[index].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));

    // Back to login
    showLogin();

    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPassword").value = "";
    document.getElementById("loginSuccess").textContent =
        "Password updated. Please log in with your new password.";
}

//buttons

// Back to login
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

// Send verification code
document.getElementById("sendCodeBtn").addEventListener("click", sendVerificationCode);

// Verify code
document.getElementById("verifyCodeBtn").addEventListener("click", verifyCode);

// Close popup using X button
document.getElementById("closeVerification").addEventListener("click", closeVerification);

// Close popup using Cancel button
document.getElementById("cancelVerification").addEventListener("click", closeVerification);


// Function to close verification popup
function closeVerification() {

    // Close popup
    document.getElementById("verificationPopup").hidden = true;

    // Clear verification input
    document.getElementById("verificationCode").value = "";

    // Clear error message
    showError("verification", "");

}

// Press Enter in login email
document.getElementById("loginEmail").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        loginButton.click();
    }
});

// Press Enter in login password
document.getElementById("loginPassword").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        loginButton.click();
    }
});

// Press Enter in reset email
document.getElementById("resetEmail").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("sendCodeBtn").click();
    }
});

// Press Enter in verification code
document.getElementById("verificationCode").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("verifyCodeBtn").click();
    }
});

// Press Enter in new password
document.getElementById("resetPassword").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("resetBtn").click();
    }
});

// Press Enter in confirm password
document.getElementById("resetConfirm").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("resetBtn").click();
    }
});