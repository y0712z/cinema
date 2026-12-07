// bank javasript (demo only, not charging real money)

const pending = JSON.parse(sessionStorage.getItem("pendingPayment"));

if(!pending){
    window.location.href= "payment.html";
    throw new Error("No pending payment");
}

function money(number){
    return "RM" + Number(number).toFixed(2);
}

// Display transaction details
document.getElementById("bank-name").textContent = pending.bank;
document.getElementById("amount").textContent = money(pending.total);
document.getElementById("datetime").textContent = new Date().toLocaleString("en-MY");
document.getElementById("reference").textContent = pending.ref;

// Approve/decline the payment
function showResult(success){
    sessionStorage.setItem("paymentResult", success ? "approved" : "rejected");

    document.getElementById("step-approval").classList.add("hide");
    document.getElementById("step-result").classList.remove("hide");

    document.getElementById("result-icon").textContent = success ? "✔" : "✖";
    document.getElementById("result-icon").style.color = success ? "green" : "red";

    document.getElementById("result-title").textContent = success ? "Payment Approval" : " Payment Declined";
    document.getElementById("result-amount").textContent = money(pending.total);


    document.getElementById("result-message").textContent = success ? "Your payment was successful." : "Your payment was cancelled.";
}

function goBack(){
    window.location.href ="payment.html";
}