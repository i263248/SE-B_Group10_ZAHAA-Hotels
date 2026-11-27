
/* ========================================
   ZAHAA HOTELS - JAVASCRIPT
======================================== */

/* ---------- Login / Register Tabs ---------- */

function showLogin() {
    const loginSection = document.getElementById("loginForm");
    const registerSection = document.getElementById("registerForm");

    if (loginSection) loginSection.style.display = "block";
    if (registerSection) registerSection.style.display = "none";
}

function showRegister() {
    const loginSection = document.getElementById("loginForm");
    const registerSection = document.getElementById("registerForm");

    if (loginSection) loginSection.style.display = "none";
    if (registerSection) registerSection.style.display = "block";
}

/* ---------- Registration ---------- */

const registerForm = document.getElementById("registerForm");

if (registerForm && registerForm.tagName === "FORM") {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("registerName")?.value;
        const email = document.getElementById("registerEmail")?.value;

        alert("Registration form submitted! This is a front-end prototype.");

        if (name && email) {
            localStorage.setItem("userName", name);
            localStorage.setItem("userEmail", email);
        }
    });
}

/* ---------- Login ---------- */

const loginForm = document.getElementById("loginForm");

if (loginForm && loginForm.tagName === "FORM") {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Login interface tested! This is a front-end prototype, not a real authentication system.");
    });
}

/* ---------- Dashboard Profile ---------- */

const profileForm = document.getElementById("profileForm");

if (profileForm) {
    const savedName = localStorage.getItem("userName");
    const savedEmail = localStorage.getItem("userEmail");

    const nameField = document.getElementById("profileName");
    const emailField = document.getElementById("profileEmail");

    if (nameField && savedName) nameField.value = savedName;
    if (emailField && savedEmail) emailField.value = savedEmail;

    const displayName = document.getElementById("userName");
    const displayEmail = document.getElementById("userEmail");

    if (displayName && savedName) displayName.textContent = savedName;
    if (displayEmail && savedEmail) displayEmail.textContent = savedEmail;

    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("profileName")?.value;
        const email = document.getElementById("profileEmail")?.value;
        const phone = document.getElementById("userPhone")?.value;
        const address = document.getElementById("userAddress")?.value;

        if (name) localStorage.setItem("userName", name);
        if (email) localStorage.setItem("userEmail", email);
        if (phone) localStorage.setItem("userPhone", phone);
        if (address) localStorage.setItem("userAddress", address);

        if (displayName && name) displayName.textContent = name;
        if (displayEmail && email) displayEmail.textContent = email;

        alert("Profile updated successfully!");
    });
}

/* ---------- Wishlist Removal ---------- */

document.querySelectorAll(".remove-button").forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".wishlist-card");

        if (card) {
            card.remove();
            alert("Hotel removed from your wishlist!");
        }
    });
});
