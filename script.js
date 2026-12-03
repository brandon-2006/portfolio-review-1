
// Display a welcome message when the portfolio loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to my developer portfolio!");

    // Highlight the navigation link for the current section
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navigationLinks.forEach(function (item) {
                item.style.color = "#f8fafc";
            });

            this.style.color = "#38bdf8";
        });
    });
});
