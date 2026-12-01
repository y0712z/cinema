function agreeTerms() {

    var termsTicked = document.getElementById("terms").checked;

    if (termsTicked === true) {

        localStorage.setItem("termsAccepted", "true");

        window.close();

    } else {

        document.getElementById("termsError").textContent =
            "Please accept the Terms & Service";

    }
}