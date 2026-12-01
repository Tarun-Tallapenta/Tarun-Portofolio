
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

const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");
});

// Close menu after clicking a navigation link
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.classList.add("fa-bars");
        menuIcon.classList.remove("fa-xmark");
    });
});
