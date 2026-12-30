//variables
var currentStep = 1;
var totalSteps = 3;

var progressFill = document.getElementById("progress");
var backButton = document.getElementById("backBtn");
var nextButton = document.getElementById("nextBtn");

// Demo email verification
var signupVerificationCode = "123456";
var signupEmailVerified = false;
var verifiedSignupEmail = "";

// Get today's date using Malaysia's local date
var today = new Date();

var todayDate = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

//block future dates in step 3 of dob
document.getElementById("dob").max = todayDate;

// Start a new signup
function startSignup() {
    localStorage.removeItem("termsAccepted");
}

// Call when signup page starts
startSignup();

//depending on which step will show the circle
function showStep(number) {
    for (var i = 1; i <= totalSteps; i++) {
        var step = document.getElementById("step" + i);
        var circle = document.getElementById("circle" + i);

        if (i === number) {
            step.className = "step active";
            circle.className = "circle active";
            circle.textContent = i;
        }
        else if (i < number) {
            step.className = "step";
            circle.className = "circle complete";
            circle.textContent = i;
        }
        else {
            step.className = "step";
            circle.className = "circle";
            circle.textContent = i;
        }
    }

    //progress bar
    progressFill.style.width = (number / totalSteps) * 100 + "%"

    //back button hidden in step 1
    if (number === 1) {
        backButton.style.display = "none";
    }
    else {
        backButton.style.display = "block";
    }

    //last step button say finish
    if (number === totalSteps) {
        nextButton.textContent = "Finish";
    }
    else {
        nextButton.textContent = "Continue";
    }
}

//saved users: stores signin input
function getUsers () {
    var saved = localStorage.getItem("users")
    if (saved === null) {
        return [];
    }
    return JSON.parse(saved);
}

function emailAlreadyUsed(email) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
        if (users[i].email === email) {
            return true;
        }
    }
    return false;
}

// Check email format
function validEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Send demo verification code
function sendSignupVerification() {

    var email = document.getElementById("email").value.trim().toLowerCase();

    showError("email", "");

    // Check email format
    if (!validEmail(email)) {
        showError("email", "Enter a valid email address");
        return;
    }

    // Check whether email is already registered
    if (emailAlreadyUsed(email)) {
        showError("email", "An account with this email already exists");
        return;
    }

    // Save email for verification
    verifiedSignupEmail = email;

    // Clear previous verification input and error
    document.getElementById("verificationCode").value = "";
    showError("verification", "");

    // Show verification popup
    document.getElementById("verificationPopup").hidden = false;
}

// Verify demo code
function verifySignupCode() {

    var code = document.getElementById("verificationCode").value.trim();

    showError("verification", "");

    if (code === "") {
        showError("verification", "Enter the verification code");
        return;
    }

    if (code !== signupVerificationCode) {
        showError("verification", "Incorrect verification code");
        return;
    }

    // Verification successful
    signupEmailVerified = true;

    // Keep the verified email
    verifiedSignupEmail = document.getElementById("email").value.trim().toLowerCase();

    // Close popup
    document.getElementById("verificationPopup").hidden = true;

    // Show verified status
    document.getElementById("emailStatus").textContent = "✓ Email verified";

    // Hide Verify button
    document.getElementById("verifyEmailBtn").hidden = true;
}

// Close verification popup
function closeSignupVerification() {

    document.getElementById("verificationPopup").hidden = true;

    document.getElementById("verificationCode").value = "";

    showError("verification", "");
}

document.getElementById("email").addEventListener("input", function() {

    var email = this.value.trim().toLowerCase();

    if (email !== verifiedSignupEmail) {

        signupEmailVerified = false;
        verifiedSignupEmail = "";

        document.getElementById("emailStatus").textContent = "";
        document.getElementById("verifyEmailBtn").hidden = false;
    }
});

function phoneAlreadyUsed(phone) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
        if (users[i].phone === phone) {
            return true;
        }
    }
    return false;
}

// Allow only numbers in phone input
document.getElementById("phone").addEventListener("input", function() {

    this.value = this.value.replace(/\D/g, "").slice(0, 10);

});

//checking what user typed and error checking
function showError (fieldName, message) {
    document.getElementById(fieldName + "Error").textContent = message;
}

//check step 1 input (email and phone no.)
function checkStep1() {
    var allGood = true;
    var email = document.getElementById("email").value.trim().toLowerCase();
    // Malaysian phone number validation
    var phone = document.getElementById("phone").value.trim();
    
    phone = phone.replace(/\s/g, "");
    showError("email", "");
    showError("phone", "");

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
        showError("email", "Enter a valid email, like name@example.com");
        allGood = false;
    }

    else if (emailAlreadyUsed(email)) {
        showError("email", "An account with this email already exists");
        allGood = false;
    }

    // Malaysian mobile number must start with 1
    if (!/^1[0-9]{8,9}$/.test(phone)) {
        showError("phone", "Enter a valid Malaysian phone number");
        allGood = false;
    }

    else if (phoneAlreadyUsed("60" + phone)) {
        showError("phone", "This phone number is already registered");
        allGood = false;
    }

    // Check email verification
    var email = document.getElementById("email").value.trim().toLowerCase();

    if (!signupEmailVerified || email !== verifiedSignupEmail) {
        showError("email", "Please verify your email address first");
        allGood = false;
    }

    return allGood;
}

//check step 2 (password and confirm pass)
function checkStep2() {
    var allGood = true;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;

    showError("password", "");
    showError("confirm", "");

    var hasNumber =/\d/.test(password);
    var hasSymbol = /[^A-Za-z0-9]/.test(password); // anything that is not a letter or number

    //stronger password (min 8 + number + symbol + upper + lower)
    if (password.length < 8) {
        showError("password", "Use at least 8 characters");
        allGood = false;
    }
    else if (!hasNumber) {
        showError("password", "Add at least one number");
        allGood = false;
    }
    else if (!hasSymbol) {
        showError("password", "Add at least one symbol");
        allGood = false;
    }
    else if (!/[A-Z]/.test(password)) {
        showError("password", "Add at least one uppercase letter");
        allGood = false;
    }
    else if (!/[a-z]/.test(password)) {
        showError("password", "Add at least one lowercase letter");
        allGood = false;
    }
    
    //make sure password both match
    if (confirm !== password || confirm === "") {
        showError("confirm", "Passwords do not match");
        allGood = false;
    }

    return allGood;
}


//check step 3 (username and dob and terms)
//work out age from dob (minimum 13yo)
function getAge(dob) {
    var parts = dob.split("-");
    var birthYear = parseInt(parts[0], 10);
    var birthMonth = parseInt(parts[1], 10) - 1; // months start at 0
    var birthDay = parseInt(parts[2], 10);

    var today = new Date();
    var age = today.getFullYear() - birthYear;

    // haven't had birthday yet this year
    if (today.getMonth() < birthMonth ||
       (today.getMonth() === birthMonth && today.getDate() < birthDay)) {
        age = age - 1;
    }

    return age;
}

function checkStep3() {
    var allGood = true;
    var username = document.getElementById("username").value.trim();
    var dob = document.getElementById("dob").value;
    var termsTicked = localStorage.getItem("termsAccepted");

    showError("username", "");
    showError("dob", "");
    showError("terms", "");

    if (username.length < 3 || username.length > 20) {
        showError("username", "Username must be between 3 and 20 characters");
        allGood = false;
    }

    else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        showError("username", "Only letters, numbers and underscores are allowed");
        allGood = false;
    }

    if (dob === "") {
        showError("dob", "Select your date of birth");
        allGood = false;
    }
    else if (getAge(dob) < 13) {
        showError("dob", "You must be at least 13 years old to sign up.");
        allGood = false;
    }

    if (termsTicked !== "true") {
    showError("terms", "Accept the Terms & Service to continue");
    allGood = false;
    }

    return allGood;

}

//finishing: success message
function finish () {
    var newUser = {
        email: document.getElementById("email").value.trim().toLowerCase(),
        phone: "60" + document.getElementById("phone").value.replace(/[\s-]/g, ""),
        password: document.getElementById("password").value,
        username: document.getElementById("username").value.trim(),
        dob: document.getElementById("dob").value
    };

    //add to saved list and save list again
    var users = getUsers();
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    //save current logged-in user
    localStorage.setItem("currentUser", newUser.email);

    //show popup
    showPopup(
        "Success!",
        "Your account has been created.",
        "../Images/Logo and Icon/success_icon.svg",
        "success"
    );
}

//button clicks
nextButton.addEventListener("click", function() {
    var isValid = false;

    //check which step currently on
    if (currentStep === 1) {
        isValid = checkStep1();
    }

    else if (currentStep === 2) {
        isValid = checkStep2();
    }

    else {
        isValid = checkStep3();
    }

    //if theres error user must fix first
    if (isValid === false) {
        return;
    }

    if (currentStep < totalSteps) {
        currentStep = currentStep + 1;
        showStep(currentStep);
    }

    else {
        finish();
    }
});

// Press Enter in email input
document.getElementById("email").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();

        if (signupEmailVerified && 
            this.value.trim().toLowerCase() === verifiedSignupEmail) {
            nextButton.click();
        } else {
            document.getElementById("verifyEmailBtn").click();
        }
    }
});

// Press Enter in phone input
document.getElementById("phone").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});

// Press Enter in password input
document.getElementById("password").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});

// Press Enter in confirm password input
document.getElementById("confirm").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});

// Press Enter in username input
document.getElementById("username").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});

// Press Enter in date of birth input
document.getElementById("dob").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        nextButton.click();
    }
});

document.getElementById("verificationCode").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("verifyCodeBtn").click();
    }
});

//Back button: go back the previous step
backButton.addEventListener("click", function() {
    if (currentStep > 1) {
        currentStep = currentStep -1;
        showStep(currentStep);
    }
});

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

document.getElementById("showPassword").addEventListener("click", function() {
    togglePassword("password", "showPassword");
});

document.getElementById("showConfirm").addEventListener("click", function() {
    togglePassword("confirm", "showConfirm");
});

// Email verification buttons
document.getElementById("verifyEmailBtn").addEventListener("click", sendSignupVerification);

document.getElementById("verifyCodeBtn").addEventListener("click", verifySignupCode);

document.getElementById("closeVerification").addEventListener("click", closeSignupVerification);

document.getElementById("cancelVerification").addEventListener("click", closeSignupVerification);

// Display first signup step
showStep(1);