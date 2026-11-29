# SE-B_Group10_ZAHAA-Hotels
Zainab-uz-Zuha (26i-3269) - Booking, Checkout, Confirmation
# ZAHAA Hotels — Book. Manage. Travel Better.

**Theme:** Hotel Booking (Theme #25)
**Section:** SE-B | **Group:** To be filled

**Live Website:** _[To be added after deployment]_
**Google Form:** _[To be added after form creation]_

---

## 🌐 About the Website
ZAHAA Hotels is a luxury hotel booking platform for Pakistan's most iconic cities. Users can browse destinations and their famous landmarks, calculate stay costs, and contact support.

---

## 🚀 Project Setup

This is a pure front-end static website (HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript) with browser `localStorage` persistence—no build step, database, or backend server is required.

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd SE-B_Group10_ZAHAA-Hotels
   ```
2. **Run locally (choose either option):**
   - **Option A (Local Static Server — recommended):**
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in your browser.
   - **Option B (VS Code Live Server / Direct Open):**
     Right-click `index.html` and select **Open with Live Server**, or open `index.html` directly in your browser.

---

## 🧭 End-to-End User Journey

1. **Explore & Plan (`index.html`, `pages/destinations.html`, `pages/packages.html`, `pages/calculator.html`, `pages/wishlist.html`):**
   - Browse destinations across Pakistan, claim seasonal promo deals (`ZAHAA30`, `ZAHAA25`, `LAHORE25`, `HUNZA20`, `SWAT25`, `NARAN25`), estimate trip budgets, or pick a saved stay from your wishlist.
   - Clicking **Book Now** / **Explore** safely passes the selected suite (`?suite=...` / `localStorage`) and dates to `pages/booking.html`.
2. **Reserve a Suite (`pages/booking.html`):**
   - Pre-selects your chosen suite, enforces valid future check-in/check-out dates, lets you toggle optional add-ons (Organic Breakfast, Private Airport Pickup), and calculates live PKR pricing (including 10% tax) before redirecting to checkout.
3. **Checkout & Promo Application (`pages/checkout.html`):**
   - Reviews your stay summary, auto-applies or validates promo codes, validates guest and card details, generates a `ZH-XXXX` booking reference, and saves the confirmed reservation.
4. **Confirmation & Receipt (`pages/confirmation.html`):**
   - Displays the official `ZH-XXXX` receipt with a **Print Receipt** option and saves the booking to `zahaaBookingsList` in `localStorage`.
   - Provides direct next steps to **View in Dashboard** (`pages/dashboard.html`), **Write a Review** (`pages/reviews.html`), or go **Back to Home** (`index.html`).
5. **Manage Bookings & Reviews (`pages/dashboard.html`, `pages/reviews.html`):**
   - View all confirmed reservations (`ZH-XXXX`, suite, dates, total paid) in **My Dashboard** with live **Cancel** support, or submit a verified guest review.

---

## ✨ Feature Table (Member 1)

| Feature | Category | Page | Member |
|---|---|---|---|
| Destination search bar with city/date validation | Forms & Input | index.html | Member 1 |
| Night stay cost calculator | Logic & Calculation | index.html | Member 1 |
| Last search saved and restored | State & Memory | index.html | Member 1 |
| Hero image carousel (3 slides) | Interaction | index.html | Member 1 |
| Destination cards with landmarks rendered from JS array | Data & Display | index.html | Member 1 |
| Destination filter (All / Plains / Coastal / Mountains / Heritage) | Data & Display | destinations.html | Member 1 |
| Destination grid with famous landmark pills from JS array | Data & Display | destinations.html | Member 1 |
| Last-visited city saved to localStorage | State & Memory | destinations.html | Member 1 |
| Contact form with live field validation | Forms & Input | contact.html | Member 1 |
| Character counter on message field | Interaction | contact.html | Member 1 |
| Submitted messages saved to localStorage | State & Memory | contact.html | Member 1 |
| FAQ accordion | Interaction | contact.html | Member 1 |
| Mobile hamburger menu (Bootstrap) | Responsive & Accessible | All pages | Member 1 |
| Responsive grid (desktop + mobile) | Responsive & Accessible | All pages | Member 1 |

---

> **AI Image Disclosure:** Images on this website were generated using **Google Imagen**. All AI-generated images are disclosed in the footer of every page.
