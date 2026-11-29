# ZAHAA Hotels

A clean, responsive hotel discovery website built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** as a Software Engineering frontend project.

## Project Description

**ZAHAA Hotels** showcases curated boutique stays across Pakistan—**Lahore**, **Islamabad**, **Hunza**, and **Karachi**—using the shared ZAHAA Hotels design system:

- Warm Beige (`#F5F2EB`)
- Soft Cream (`#FAF8F5`)
- Olive Green (`#4A5335`)
- Dark Charcoal Olive (`#2C3022`)
- Typography: **Playfair Display** (headings) & **Plus Jakarta Sans** (body)

> **Demonstration Data & AI Media Disclosure:** All hotel names, room tiers, star ratings, and nightly prices displayed on this website are **sample demonstration data** created for educational presentation purposes. Photorealistic architectural and room images in `images/` were generated using AI image generation for visual presentation, and the ZAHAA Hotels logo (`images/zahaa-logo.jpg`) was provided as the team brand asset.

## Technologies Used

- **HTML5** — Semantic multi-page layout with shared team header (`Home`, `Stays`, `Deals`, `Reviews`, `Calculator`, and profile button) and shared footer
- **CSS3** — Shared stylesheet (`css/style.css`) with CSS variables, Flexbox, CSS Grid, and responsive media queries
- **Vanilla JavaScript** — Shared script (`js/script.js`) for search/price/rating filters, dynamic `?id=` routing, gallery lightbox, accordions, `localStorage` comparison, and contact form validation

No external frontend frameworks, backend servers, or databases are required.

## Folder Structure

```text
ZAHAA_Hotels/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── pages/
│   ├── hotels.html
│   ├── hotel-details.html
│   ├── compare.html
│   └── contact.html
│
├── images/
│   ├── hotel-lahore.jpg
│   ├── hotel-islamabad.jpg
│   ├── hotel-hunza.jpg
│   ├── hotel-karachi.jpg
│   ├── room-deluxe.jpg
│   ├── room-suite.jpg
│   └── zahaa-logo.jpg
│
└── docs/
    └── prototype-photos/
        ├── hotels-desktop-prototype.png
        ├── hotels-mobile-prototype.png
        ├── hotel-details-prototype.png
        └── compare-prototype.png
```

## Features by Page (Member 2 + Shared Core)

1. **Home Page (`index.html`)**
   - Shared ZAHAA Hotels header and footer matching the 5-member team layout
   - Hero section with *"Find a place to feel at home."* and primary CTA buttons
   - Three value sections: **Thoughtful Places**, **Simple Planning**, and **Made for You**
   - Signature destination cards linking directly to dynamic hotel detail pages

2. **Stays / Hotels Listing (`pages/hotels.html`) — Member 2**
   - Displays all four curated properties with real-style photography, name, location, star rating, and nightly price
   - Live JavaScript search by hotel name or city
   - Working maximum price and minimum star rating filters, plus Reset control
   - **View Details** and **Add to Compare** buttons on each card

3. **Hotel Details (`pages/hotel-details.html`) — Member 2**
   - Reads the `?id=` URL parameter to render the selected hotel dynamically
   - Main hotel image + additional room gallery thumbnails
   - Interactive **lightbox modal** with Next/Previous and keyboard (`Escape`, `ArrowLeft`, `ArrowRight`) controls
   - Expandable **accordion** sections for Room Information and Facilities & Amenities

4. **Compare Hotels (`pages/compare.html`) — Member 2**
   - Persists shortlisted hotels using browser `localStorage`
   - Enforces a maximum of **2 hotels** side by side with a toast notification if the user tries to add a third
   - Displays image, location, rating, price, description, and individual **Remove** / **Clear All** controls
   - Shows a clear empty-state prompt when no hotels are selected

5. **Contact (`pages/contact.html`)**
   - Includes Name, Email, and Message inputs
   - Custom client-side JavaScript validation with inline error messages
   - Displays a frontend demonstration confirmation banner upon valid submission (no backend submission)

> **Team Navigation Note:** Top navbar links for **Deals** (`pages/packages.html`), **Reviews** (`pages/reviews.html`), **Calculator** (`pages/calculator.html`), and **Account Profile** (`pages/dashboard.html`) follow the shared 5-member ZAHAA Hotels site map so Member 2's pages integrate cleanly into the combined team repository.

## How to Run Locally

1. Download or extract `ZAHAA_Hotels_Complete.zip`.
2. Open `ZAHAA_Hotels/index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari).
3. Use **Stays** in the top navigation bar (or **Explore Hotels** on the home page) to test search, filters, hotel details, gallery lightbox, accordions, and 2-hotel comparison.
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
