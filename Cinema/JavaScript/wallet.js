// wallet(demo).js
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

// Continue payment with account
document.getElementById("login-button")
    .addEventListener("click", function(){

        const error = document.getElementById("login-error");
        error.textContent = "";

        if (!/^0\d{9,10}$/.test(phonenumber)) {
            phoneError.textContent = "Please enter a valid phone number.";
            phonenumber.focus();
            return;
        }

        if (!/^\d{6}$/.test(pin.value)) {
            pinError.textContent = "Enter a 6-digit PIN number.";
            pin.focus();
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