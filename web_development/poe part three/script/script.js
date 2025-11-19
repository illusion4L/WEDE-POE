// --------------------------
// 1. Highlight Active Nav Link
// --------------------------
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll("nav ul li a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

// --------------------------
// 2. Smooth Scrolling for Internal Links
// --------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// --------------------------
// 3. Fade-In On Scroll Animations
// --------------------------
const elements = document.querySelectorAll("section, .blog-post, .timeline-item");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

elements.forEach(el => {
    el.style.opacity = 0;
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.8s ease-out";
    observer.observe(el);
});

// --------------------------
// 4. Contact Form Validation (contact.html)
// --------------------------
const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", function (e) {
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            e.preventDefault();
            alert("Please fill in all fields before submitting.");
            return;
        }

        alert("Thank you! Your message has been sent.");
    });
}

// --------------------------
// 5. Mobile Menu Toggle (future-proof)
// --------------------------
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector("nav ul");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        hamburger.classList.toggle("active");
    });
}
