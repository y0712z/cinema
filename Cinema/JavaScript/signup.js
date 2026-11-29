//variables
var currentStep = 1;
var totalSteps = 3;

var progressFill = document.getElementById("progress");
var backButton = document.getElementById("nextBtn");
var nextButton = document.getElementById("nextBtn");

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
            circle.className = "circle done";
            circle.textContent = "✔";
        }
        else {
            step.className = "step";
            circle.className = "circle";
            circle.textContent = i;
        }
    }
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
        nextButton.textContent = "Continue"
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



showStep(3);
