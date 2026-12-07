// wallet javasript (demo only, not charging real money)
// Read pending payment from payment.js
const pending = JSON.parse(
    sessionStorage.getItem("pendingPayment")
);

// check payment info
if (!pending) {
    window.location.href ="payment.html";
    throw new Error("No pending payment");
}

//Money format
function money(number){
    return "RM" + Number(number).toFixed(2);
}

// Show selected 
function showStep(id){
    document.getElementById("step-login")
    .classList.add("hide");

    document.getElementById("step-approval")
    .classList.add("hide");

    document.getElementById("step-result")
    .classList.add("hide");

    document.getElementById(id)
    .classList.remove("hide");
}

// Show transaction details
document.getElementById("amount").textContent = money(pending.total);
document.getElementById("datetime").textContent = new Date().toLocaleString("en-MY");
document.getElementById("reference").textContent = pending.ref;

// Make the error message under the corresponding field
// show error message
function showError(input, error, message){
    error.textContent = message;
    input.classList.add("invalid");
}
// clear the error message
function clearError(input, error){
    error.textContent ="";
    input.classList.remove("invalid");
}

// retrieve HTML elements (phonenumber, pin)
const phonenumber = document.getElementById("phonenumber");
const phonenumberError = document.getElementById("phonenumber-error")

const pin = document.getElementById("pin");
    const pinError = document.getElementById("pin-error");

// Get input elements
phonenumber.addEventListener("input", function(){ // allow user keyin numbers only
    this.value = this.value.replace(/\D/g, "");
});

pin.addEventListener("input", function(){ // allow user keyin numbers only
    this.value = this.value.replace(/\D/g, "");
});

// Continue payment with account
document.getElementById("login-button")
    .addEventListener("click", function(){

        clearError(phonenumber, phonenumberError);
        clearError(pin, pinError);

        let valid = true;

        // phone number format
        if (!/^0\d{9,10}$/.test(phonenumber.value)) {
            showError(phonenumber, phonenumberError, "Please enter a valid phone number.");
            valid = false;
        }

        // pin number format
        if (!/^\d{6}$/.test(pin.value)) {
            showError(pin, pinError, "Please enter a valid PIN number.");
            valid = false;
        }

        if (!valid){
            return;
        }

        phonenumber.value = "";
        pin.value = "";
    
        document.getElementById("page-title")
            .textContent = "Secure Approval";

        showStep("step-approval");
});



// Approve payment
document.getElementById("approve")
    .addEventListener("click", function(){

        sessionStorage.setItem("paymentResult", "approved");
        showResult(true);
    });

// reject payment
document.getElementById("reject")
    .addEventListener("click", function(){

        sessionStorage.setItem("paymentResult", "rejected");

        showResult(false);
    });

// Display payment result
function showResult(success){

    const icon = document.getElementById("result-icon");
    const title = document.getElementById("result-title");
    const message = document.getElementById("result-message");

    document.getElementById("page-title").textContent = "Payment Result";
    document.getElementById("result-amount").textContent = money(pending.total);

    if(success){
        icon.textContent ="✔";
        icon.className ="result-icon success";

        title.textContent = "Payment Successful !";
        message.textContent = "Your transaction has been approved.";
   
    } else {
        icon.textContent = "✖";
        icon.className ="result-icon failed";

        title.textContent = "Payment Rejected !";
        message.textContent = "Your transaction has been cancelled.";
    }

    showStep("step-result");
}

// Return to the cinema payment page.
document.getElementById("return-button")
.addEventListener("click", function(){

    window.location.href = "payment.html";
});

// "Go back" button to previous page (login tng page)
document.getElementById("back-button")
.addEventListener("click", function(){

    const approval = document.getElementById("step-approval");

    if (!approval.classList.contains("hide")){
        showStep("step-login");

        document.getElementById("page-title")
            .textContent = "Touch' n Go eWallet";
    } else {

        window.location.href = "payment.html";
    }
});