
// MAZEN KHALED - PERSONAL PORTFOLIO

// Display the current year automatically
const year = new Date().getFullYear();

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `© ${year} Mazen Khaled. Built with curiosity.`;
}

// Smooth reveal animation when sections appear
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});

console.log("Mazen Khaled portfolio loaded successfully.");
