/* ===== MOBILE MENU TOGGLE ===== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

/* ===== DARK MODE TOGGLE ===== */
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

/* ===== SKILL BAR ANIMATION ===== */
window.addEventListener("load", () => {
    const skills = document.querySelectorAll(".progress span");

    skills.forEach(skill => {
        const width = skill.style.width;
        skill.style.width = "0";
        setTimeout(() => {
            skill.style.width = width;
        }, 300);
    });
});

/* ===== PROFILE ICON POPUPS ===== */
const popupInfo = document.getElementById("popupInfo");

const profileData = {
    phone: "Phone: +234 806 691 9792",
    github: "GitHub: github.com/Chizoba-Enunwaonye",
    linkedin: "LinkedIn: linkedin.com/in/chizoba-enunwaonye"
};

function showPopup(type) {
    popupInfo.innerHTML = `
        <p>${profileData[type]}</p>
        <button onclick="closePopup()">Close</button>
    `;
    popupInfo.style.display = "block";
}

function closePopup() {
    popupInfo.style.display = "none";
}

/* ===== CONTACT FORM VALIDATION ===== */
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
    } else {
        formMessage.textContent = "Message sent successfully!";
        formMessage.style.color = "green";
        contactForm.reset();
    }
});