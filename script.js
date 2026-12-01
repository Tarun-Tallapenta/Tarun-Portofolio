
// =================================
// CONTACT EMAIL FUNCTIONALITY
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const emailButton = document.getElementById("emailContactBtn");

    const email = "o220132@rguktong.ac.in";

    if (emailButton) {

        const subject = "Contact from Portfolio";

        const gmailURL =
            "https://mail.google.com/mail/?view=cm&fs=1&to=" +
            encodeURIComponent(email) +
            "&su=" +
            encodeURIComponent(subject);

        emailButton.href = gmailURL;

    }

});
