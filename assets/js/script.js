
/* =====================================================
   THABANG VIP TOILETS
   Complete Website JavaScript
   ===================================================== */

/* 1. BUSINESS CONFIGURATION */
const BUSINESS_WHATSAPP = "27XXXXXXXXX";

/* 2. WHATSAPP FUNCTION */
function openWhatsApp(message) {
    if (
        BUSINESS_WHATSAPP === "27XXXXXXXXX" ||
        !/^\d{10,15}$/.test(BUSINESS_WHATSAPP)
    ) {
        alert("Please add your correct WhatsApp number in script.js.");
        return;
    }

    const whatsappURL =
        "https://wa.me/" +
        BUSINESS_WHATSAPP +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

/* 3. MOBILE NAVIGATION */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

/* 4. GENERAL WHATSAPP BUTTONS */
document.querySelectorAll(".whatsapp-link").forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();

        const message =
            "Hello Thabang VIP Toilets! I would like to enquire about your services. Please assist me.";

        openWhatsApp(message);
    });
});

/* 5. SERVICE ENQUIRY BUTTONS */
document.querySelectorAll(".service-link").forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();

        const buttonText = button.textContent.toLowerCase();

        let serviceName = "Portable Toilet Hire";

        if (buttonText.includes("freezer")) {
            serviceName = "Mobile Freezer Hire";
        }

        const message =
            "Hello Thabang VIP Toilets!\n\n" +
            "I am interested in your " +
            serviceName +
            " service.\n\n" +
            "Please provide me with more information.";

        openWhatsApp(message);
    });
});

/* 6. CONTACT FORM */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim() || "";
        const phone = document.getElementById("phone")?.value.trim() || "";
        const service = document.getElementById("service")?.value || "";
        const message = document.getElementById("message")?.value.trim() || "";

        if (!name || !phone || !service || !message) {
            alert("Please complete all fields before submitting.");
            return;
        }

        if (!/^[0-9+\s()-]{7,20}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        const whatsappMessage =
            "NEW WEBSITE ENQUIRY\n\n" +
            "Hello Thabang VIP Toilets!\n\n" +
            "Customer Name: " + name + "\n" +
            "Phone Number: " + phone + "\n" +
            "Service Required: " + service + "\n\n" +
            "Message:\n" + message;

        openWhatsApp(whatsappMessage);
    });
}

/* 7. AUTOMATIC FOOTER YEAR */
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

/* 8. SMOOTH SCROLLING */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetID = link.getAttribute("href");

        if (!targetID || targetID === "#") return;

        const target = document.querySelector(targetID);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

/* 9. ACTIVE NAVIGATION ON SCROLL */
const pageSections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a[href^='#']");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const currentID = entry.target.id;

                    navigationLinks.forEach(function (link) {
                        link.classList.remove("active-link");

                        if (link.getAttribute("href") === "#" + currentID) {
                            link.classList.add("active-link");
                        }
                    });
                }
            });
        },
        {
            root: null,
            threshold: 0.25
        }
    );

    pageSections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}

/* 10. NAVBAR SCROLL EFFECT */
const navbar = document.querySelector(".navbar");

function updateNavbar() {
    if (!navbar) return;

    if (window.scrollY > 30) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

/* 11. WEBSITE LOADED */
console.log("Thabang VIP Toilets website loaded successfully.");
