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

        const name = document.getElementById("fullName")?.value;
        const email = document.getElementById("registerEmail")?.value;

        if (name && email) {
            localStorage.setItem("userName", name);
            localStorage.setItem("userEmail", email);

            alert("Registration form submitted! This is a front‑end prototype.");
        }
    });
}

/* ---------- Login ---------- */

const loginForm = document.getElementById("loginForm");

if (loginForm && loginForm.tagName === "FORM") {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        alert(
            "Login interface tested! This is a front‑end prototype, not a real authentication system."
        );
    });
}

/* ---------- Dashboard Profile ---------- */

const profileForm = document.getElementById("profileForm");

if (profileForm) {
    const savedName = localStorage.getItem("userName");
    const savedEmail = localStorage.getItem("userEmail");

    const nameField = document.getElementById("userName");
    const emailField = document.getElementById("userEmail");

    const displayName = document.getElementById("profileName");
    const displayEmail = document.getElementById("profileEmail");

    if (nameField && savedName) nameField.value = savedName;
    if (emailField && savedEmail) emailField.value = savedEmail;

    if (displayName && savedName) displayName.textContent = savedName;
    if (displayEmail && savedEmail) displayEmail.textContent = savedEmail;

    const phoneField = document.getElementById("userPhone");
    const addressField = document.getElementById("userAddress");

    if (phoneField) {
        phoneField.value = localStorage.getItem("userPhone") || "";
    }

    if (addressField) {
        addressField.value = localStorage.getItem("userAddress") || "";
    }

    profileForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = nameField?.value;
        const email = emailField?.value;
        const phone = phoneField?.value;
        const address = addressField?.value;

        if (name) localStorage.setItem("userName", name);
        if (email) localStorage.setItem("userEmail", email);
        if (phone) localStorage.setItem("userPhone", phone);
        if (address) localStorage.setItem("userAddress", address);

        if (displayName && name) displayName.textContent = name;
        if (displayEmail && email) displayEmail.textContent = email;

        alert("Profile updated successfully!");
    });
}

/* ---------- Dashboard Confirmed Bookings ---------- */

const dashboardBookingsList = document.getElementById("dashboardBookingsList");

if (dashboardBookingsList) {
    const BOOKINGS_LIST_KEY = "zahaaBookingsList";

    function escapeBookingText(value) {
        const div = document.createElement("div");
        div.textContent = value == null ? "" : String(value);
        return div.innerHTML;
    }

    function getSavedBookings() {
        try {
            const raw = localStorage.getItem(BOOKINGS_LIST_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }

    function renderDashboardBookings() {
        const bookings = getSavedBookings();

        if (bookings.length === 0) {
            dashboardBookingsList.innerHTML =
                '<p style="color: var(--muted); margin-bottom: 14px;">No confirmed bookings yet. Book a suite to manage your reservations here.</p>' +
                '<a href="booking.html" class="btn-olive">Book a Stay</a>';
            return;
        }

        dashboardBookingsList.innerHTML = bookings
            .map(function (booking, index) {
                const ref = booking.bookingReference || "ZH-0000";
                const suite = booking.suite || (booking.stay && booking.stay.roomType) || "ZAHAA Suite";
                const city = booking.city || (booking.stay && booking.stay.city) || "";
                const checkIn = booking.checkIn || (booking.stay && booking.stay.checkIn) || "—";
                const checkOut = booking.checkOut || (booking.stay && booking.stay.checkOut) || "—";
                const totalPaid = Number(
                    booking.totalPaidPKR ??
                        (booking.payment && booking.payment.finalTotalPKR) ??
                        0
                );
                const formattedTotal = "PKR " + Math.round(totalPaid).toLocaleString("en-PK");
                const suiteLabel = city ? suite + " (" + city + ")" : suite;

                return (
                    '<div class="wishlist-card" style="margin-bottom: 14px;">' +
                        '<div>' +
                            '<h3>Booking ID: ' + escapeBookingText(ref) + '</h3>' +
                            '<p><strong>Suite:</strong> ' + escapeBookingText(suiteLabel) + '</p>' +
                            '<p><strong>Dates:</strong> ' + escapeBookingText(checkIn) + ' &rarr; ' + escapeBookingText(checkOut) + '</p>' +
                            '<p class="price"><strong>Total Paid:</strong> ' + escapeBookingText(formattedTotal) + '</p>' +
                        '</div>' +
                        '<button type="button" class="remove-button cancel-booking-btn" data-booking-index="' + index + '">Cancel</button>' +
                    '</div>'
                );
            })
            .join("");
    }

    dashboardBookingsList.addEventListener("click", function (event) {
        const cancelBtn = event.target.closest(".cancel-booking-btn");
        if (!cancelBtn) return;

        const index = Number(cancelBtn.getAttribute("data-booking-index"));
        const bookings = getSavedBookings();
        if (!Number.isInteger(index) || index < 0 || index >= bookings.length) return;

        bookings.splice(index, 1);
        try {
            localStorage.setItem(BOOKINGS_LIST_KEY, JSON.stringify(bookings));
        } catch (error) {
            // Ignore storage errors
        }
        renderDashboardBookings();
    });

    renderDashboardBookings();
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

/* ---------- Hotel Card – View Details Toggle ---------- */

document.querySelectorAll(".view-details").forEach(function (btn) {
    btn.addEventListener("click", function () {
        // The details div is the next sibling of the button
        const detailsDiv = btn.nextElementSibling;
        if (!detailsDiv) return;

        const isHidden = detailsDiv.classList.contains("hidden");
        if (isHidden) {
            detailsDiv.classList.remove("hidden");
            btn.textContent = "Hide Details";
        } else {
            detailsDiv.classList.add("hidden");
            btn.textContent = "View Details";
        }
    });
});

/* ---------- Navbar "More" Dropdown Toggle ---------- */

document.querySelectorAll(".nav-dropdown").forEach(function (dropdown) {
    const toggle = dropdown.querySelector(".nav-dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", function (event) {
        event.stopPropagation();
        const isOpen = dropdown.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
    });
});

document.addEventListener("click", function (event) {
    document.querySelectorAll(".nav-dropdown.open").forEach(function (dropdown) {
        if (!dropdown.contains(event.target)) {
            dropdown.classList.remove("open");
            const toggle = dropdown.querySelector(".nav-dropdown-toggle");
            if (toggle) toggle.setAttribute("aria-expanded", "false");
        }
    });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".nav-dropdown.open").forEach(function (dropdown) {
            dropdown.classList.remove("open");
            const toggle = dropdown.querySelector(".nav-dropdown-toggle");
            if (toggle) toggle.setAttribute("aria-expanded", "false");
        });
    }
});
