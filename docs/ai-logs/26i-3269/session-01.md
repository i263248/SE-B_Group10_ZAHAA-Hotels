# AI Session Log — Session 01

**Student / Roll ID:** `26i-3269`  
**Project:** ZAHAA Hotels (`SE-B_Group10_ZAHAA-Hotels`)  
**Date:** 2026-11-27 (Logs saved: 2026-11-29)  
**Focus:** Booking, Checkout & Confirmation Module (`pages/booking.html`, `pages/checkout.html`, `pages/confirmation.html`, `css/booking.css`, `css/checkout.css`, `css/confirmation.css`, `js/booking.js`, `js/checkout.js`, `js/confirmation.js`)

---

## 1. Prompts Used

### Prompt 1 — Initial Prototype Kickoff & Booking Wireframe (`pages/booking.html`)
> Build my three pages for ZAHAA Hotels matching my paper prototype (Part A Horizontal, Part B Mobile, Part C Vertical) using semantic HTML5, CSS3, Bootstrap, and simple, well-commented vanilla JavaScript with small clear functions I can easily explain in my viva. Put styles in css/styles.css and JavaScript in js/zahaa-booking.js, using relative paths only Olive green and cream theme (#F5F2EB background, #FAF8F5 cards/inputs, #4A5335 primary buttons/accents, #2C3022 text).
> Header with "ZAHAA HOTELS" logo, top links: Home, Booking, Checkout, Confirmation, and a "More" dropdown containing Stays, Deals, and Reviews, plus a mobile hamburger menu. Footer on every page with: About Us | Contact Us | Help.

> Build pages/booking.html strictly following my hand-drawn prototype layout using semantic HTML5, CSS3, Bootstrap, and clean, well-commented vanilla JavaScript with small functions easy to explain in a viva. Put styles in css/styles.css and JS in js/zahaa-booking.js, using relative paths only. Use an olive green and cream color palette (#F5F2EB background, #FAF8F5 card/input surface, #4A5335 primary buttons and active toggles, #2C3022 text). Header: "ZAHAA Hotels" logo on the left, links "Home | Booking | Checkout | Confirmation" plus a "More" dropdown (Stays, Deals, Reviews) on the right, and a mobile hamburger menu. Footer: "About Us | Contact Us | Help". Inside the main centered booking card, match my exact paper wireframe order without adding extra unrequested sections: a centered "Welcome" heading, Check-in Date input and Check-out Date input side by side, a Number of Guests dropdown below them, horizontal radio buttons for Room Type stored in a JS array (Standard PKR 18,000, Deluxe PKR 28,000, Suite PKR 38,000 per night), two toggle switches for Breakfast (+PKR 2,500/night) and Airport Pickup (+PKR 4,000), a clean live total price display in PKR that updates dynamically, and a centered "Book Now" button. On mobile view (Part B), show "Booking Page" heading and stack Check-in Date, Check-out Date, Number of Guests, inline radio buttons (Standard, Deluxe, Suite), Breakfast toggle, Airport Pickup toggle, and the "Book Now" button cleanly. Validate that dates are selected and Check-out is after Check-in with clear inline error messages, save booking details to localStorage on "Book Now", and redirect to checkout.html.

### Prompt 2 — Refactor to `css/booking.css` & `js/booking.js` with Step Indicator
> Overwrite and rebuild pages/booking.html, css/booking.css, and js/booking.js (and remove any unused js/zahaa-booking.js or extra css/styles.css) for ZAHAA Hotels using only HTML5, CSS3, Bootstrap, and vanilla JavaScript. Use clean relative paths (../css/booking.css and ../js/booking.js).
>
> Visual Style:
> - Google Fonts: "Playfair Display" for serif headings and "Inter" for body text.
> - Colors: warm off-white page background (#F5F2EB), soft cream cards and inputs (#FAF8F5), deep forest olive (#384836) for primary buttons, active pills, and accents, subtle borders (#E2DDD2), and dark charcoal-olive text (#2C3022).
> - Navbar: Top bar with an architectural arch emblem + "ZAHAA HOTELS" stacked logo on the left; centered horizontal pill navigation links (Home, Stays, Deals, Reviews, Calculator); and a minimal user profile icon on the right (with responsive mobile menu)
>
> Page Layout & Features:
> - Horizontal step indicator: "1. Booking" (active deep olive pill) -> "2. Checkout" -> "3. Confirmation".
> - Centered "Welcome" booking card containing: Check-in Date and Check-out Date inputs side-by-side, Number of Guests dropdown (1 to 6 Guests), Room Type radio button cards (Standard — PKR 15,000 / night, Deluxe — PKR 25,000 / night, Suite — PKR 40,000 / night), pill toggle switches for Breakfast (+PKR 2,500 / night) and Airport Pickup (+PKR 4,000 one-way), live estimated total preview in PKR, and full-width rounded deep olive "Book Now" button.

### Prompt 3 — Shared Team Layout Classes & Property Suite Cards
> Overwrite and rebuild pages/booking.html, css/booking.css, and js/booking.js for ZAHAA Hotels using HTML5, CSS3, Bootstrap 5.3.3, and vanilla JavaScript. Match the exact shared layout, class names, and relative paths used by the team's pages:
> - Load Google Fonts: "Playfair Display" (weights 600, 700) and "Plus Jakarta Sans" (weights 400, 500, 600, 700), Bootstrap 5.3.3 CSS & JS via jsdelivr CDN, and link "../css/style.css" first followed by "../css/booking.css".
> - Sticky navbar using `.zahaa-navbar`, `.zahaa-brand`, `../images/logo.jpeg`, stacked ZAHAA / HOTELS text, `.zahaa-nav-link`, `.zahaa-profile-btn`, `.zahaa-toggler`, and 4-column `.zahaa-footer`.
> - Room / Suite Type radio button cards matching the team's property suites and PKR per-night rates: Gulberg Courtyard Weekend Stay (Lahore) — PKR 38,000 / night; Margalla View Weekend Suite (Islamabad) — PKR 45,000 / night; Pine Ridge Family Retreat (Murree) — PKR 52,000 / night.

### Prompt 4 — Inline SVG Dome Fallback & Live Date Event Fix
> Update pages/booking.html, css/booking.css, and js/booking.js to fix two issues:
> 1. Brand Logo Fallback: In the navbar and footer, replace or wrap the missing ../images/logo.jpeg with an inline SVG architectural arch emblem (matching the 5-star ZAHAA Hotels dome icon in #384836) so there is never a broken image icon when opened locally.
> 2. Live Date & Price Calculation Fix: Ensure js/booking.js attaches both "input" and "change" event listeners to the Check-in Date and Check-out Date inputs, parses YYYY-MM-DD dates reliably in local timezone, and immediately updates Nights, Room Total, Add-ons, and Estimated Total in PKR whenever dates, room radio buttons, or add-on toggles change (and also runs once on page load if dates are already filled).

### Prompt 5 — Checkout Page & Card Payment Validation (`pages/checkout.html`)
> Create pages/checkout.html, css/checkout.css, and js/checkout.js for ZAHAA Hotels using HTML5, CSS3, Bootstrap 5.3.3, and vanilla JavaScript, matching the exact navbar, inline SVG arch logo, fonts (Playfair Display & Plus Jakarta Sans), colors (#F5F2EB background, #FAF8F5 cards, #384836 deep forest olive, #2C3022 text), and 4-column footer from pages/booking.html. Build the 2-column layout with Guest & Payment Details (Guest Name, Email, Phone Number, 16-digit Card Number formatted in 4-digit groups, Expiry Date MM/YY, 3-digit CVV, live card validation badge, and Error State alert box "Invalid Card Details — Please try again" with a "Retry" button) and Fare Summary & Promo Card (loading "zahaaBooking" from localStorage, itemized Room Rent, Add-ons, 10% Tax, Promo Code input with "Apply" supporting ZAHAA30, SWAT25, HUNZA20, ZAHAA10, and "Confirm Payment" saving to "zahaaConfirmedBooking" with a ZH-XXXX reference before redirecting to confirmation.html).

### Prompt 6 — 100% Parity Alignment with Teammate Pages & Confirmation Page
> Inspect pages/packages.html, css/style.css, and js/packages.js first so that pages/booking.html, pages/checkout.html, and pages/confirmation.html (along with css/booking.css, css/checkout.css, css/confirmation.css, js/booking.js, js/checkout.js, js/confirmation.js) match my teammate's existing pages 100%:
> 1. Exact Header, Logo & Footer: Copy the exact `<head>`, `<header>` (using `<img src="../images/logo.jpeg" alt="ZAHAA Hotels emblem" class="zahaa-navbar-logo">`), and 4-column `<footer>` (using `<img src="../images/logo.jpeg" alt="ZAHAA Hotels emblem" class="zahaa-footer-logo">`) directly from pages/packages.html into pages/booking.html, pages/checkout.html, and pages/confirmation.html. Remove all inline SVG logos and use the exact CSS variables and classes from css/style.css (.zahaa-navbar, .zahaa-nav-link, .zahaa-card, .btn-zahaa-primary, .btn-filter, .zahaa-promo-box, .zahaa-footer).
> 2. All 6 Suites & Exact Rates from js/packages.js: Populate the suite/room selector dropdown in pages/booking.html with ALL 6 exact suites and PKR nightly rates from js/packages.js: Margalla View Weekend Suite (Islamabad) — PKR 45,000 / night; Pine Ridge Family Retreat (Murree) — PKR 52,000 / night; Gulberg Courtyard Weekend Stay (Lahore) — PKR 38,000 / night; Karimabad Golden Hour Villa (Hunza) — PKR 68,000 / night; Malam Jabba Valley Family Chalet (Swat) — PKR 48,000 / night; Kunhar Riverside Honeymoon Escape (Naran) — PKR 56,000 / night.
> 3. Live Booking Flow (js/booking.js): Calculate nights, subtotal, 10% tax, and total live on both "input" and "change" events, validate dates and guest details, and save to localStorage ("zahaaBooking") before redirecting to checkout.html.
> 4. Checkout & All 6 Promo Codes (pages/checkout.html & js/checkout.js): Load "zahaaBooking" from localStorage, support ALL 6 promo codes from js/packages.js (ZAHAA30 = 30%, ZAHAA25 = 25%, LAHORE25 = 25%, HUNZA20 = 20%, SWAT25 = 25%, NARAN25 = 25%), validate payment card inputs, and save the confirmed reservation to localStorage ("zahaaConfirmedBooking") with a ZH-XXXX reference before redirecting to confirmation.html.
> 5. Confirmation Page (pages/confirmation.html & js/confirmation.js): Display the Booking Reference (ZH-XXXX), Guest Name, Suite Name, Destination, Check-in/Check-out dates, Total Paid in PKR, a "Paid" badge, and a Print Receipt button.

### Prompt 7 — Git Staging Isolation Check
> `git status`  
> `git reset HEAD css/style.css images/logo.jpeg js/packages.js pages/packages.html`

---

## 2. Files Created & Supporting Assets

### 2.1 Booking Page (`pages/booking.html`, `css/booking.css`, `js/booking.js`)
- **`pages/booking.html`:** Semantic HTML5 page linking Google Fonts (`Playfair Display` and `Plus Jakarta Sans`), Bootstrap `5.3.3` CSS & JS bundle via jsDelivr CDN, `../css/style.css`, and `../css/booking.css`. Shares the sticky `.zahaa-navbar` and 4-column `.zahaa-footer` with `../images/logo.jpeg` from `pages/packages.html`. Features a `#bookingForm` (`novalidate`) inside `.booking-card` with `#roomTypeSelect`, `#checkInDate`, `#checkOutDate`, `#guestsSelect` (1–6), `#breakfastToggle` (`+PKR 2,500 / night`), `#airportPickupToggle` (`+PKR 4,000 one-way`), optional guest pre-fill inputs (`#guestName`, `#guestEmail`, `#guestPhone`), and live `#staySummaryBox` (`#summaryNights`, `#summaryRoomTotal`, `#summaryAddonsTotal`, `#summarySubtotal`, `#summaryTax`, `#summaryTotal`).
- **`css/booking.css`:** Page-specific styles consuming `:root` variables and `.zahaa-card`, `.btn-zahaa-primary`, and `.btn-filter` from `css/style.css`, styling `.step-indicator` / `.step-pill`, `.suite-meta-badge`, `.addon-switch-row`, and `.stay-summary-box`.
- **`js/booking.js`:** Wrapped in an IIFE (`"use strict";`). Defines `SUITES` with all 6 suites matching `js/packages.js` (`islamabad-margalla-weekend`, `murree-pine-family`, `lahore-heritage-weekend`, `hunza-karimabad-honeymoon`, `swat-malam-family`, `naran-kunhar-honeymoon`), `BREAKFAST_PER_NIGHT = 2500`, `AIRPORT_PICKUP_ONE_WAY = 4000`, `TAX_RATE = 0.1`, and `BOOKING_STORAGE_KEY = "zahaaBooking"`. Implements `parseLocalDate()`, `calculateNights()` (using `Date.UTC` calendar differences), `calculateStayTotals()`, `updateStaySummary()`, `validateBookingForm()`, and `handleBookingSubmit()` listening to both `"input"` and `"change"` events as well as `pageshow`.

### 2.2 Checkout Page (`pages/checkout.html`, `css/checkout.css`, `js/checkout.js`)
- **`pages/checkout.html`:** Two-column layout with shared navbar/footer:
  - **Left Column (`#checkoutForm`):** Guest details (`#guestName`, `#guestEmail`, `#guestPhone`), payment card inputs (`#cardNumber`, `#cardExpiry`, `#cardCvv`), `#cardValidationBadge`, `#cardErrorAlert` with `#retryCardBtn`, and `#paymentSuccessBanner`.
  - **Right Column (`.fare-summary-card`):** Stay details (`#summarySuiteName`, `#summaryDestination`, `#summaryCheckIn`, `#summaryCheckOut`, `#summaryNights`, `#summaryGuests`), itemized PKR breakdown (`#fareRoomRent`, `#fareAddons`, `#fareSubtotal`, `#fareTax`, `#fareDiscountRow`, `#fareFinalTotal`), promo input (`#promoCodeInput`, `#applyPromoBtn`, `#promoFeedback`) inside `.zahaa-promo-box`, and `#confirmPaymentBtn`.
- **`css/checkout.css`:** Styles `.checkout-card`, `.card-validation-badge` (`.valid` / `.invalid`), `.card-error-alert`, `.payment-success-banner`, `.fare-summary-card`, `.fare-row`, and `.promo-feedback`.
- **`js/checkout.js`:** Loads `"zahaaBooking"` from `localStorage` (with `getFallbackBooking()` if opened directly), auto-checks `DEALS_PROMO_KEYS` (including `"zahaaLastClaimedCode"` from `js/packages.js`), supports all 6 promo codes (`ZAHAA30: 0.30`, `ZAHAA25: 0.25`, `LAHORE25: 0.25`, `HUNZA20: 0.20`, `SWAT25: 0.25`, `NARAN25: 0.25`), formats card number/expiry/CVV inputs, validates card numbers (16 digits, rejecting uniform repeated digits), non-expired `MM/YY` dates, and 3-digit CVVs, generates a `ZH-XXXX` booking reference (`generateBookingReference()`), saves `"zahaaConfirmedBooking"` to `localStorage`, and redirects to `confirmation.html`.

### 2.3 Confirmation Page (`pages/confirmation.html`, `css/confirmation.css`, `js/confirmation.js`)
- **`pages/confirmation.html`:** Displays `.confirmation-card` with `#previewNotice`, `#paymentStatusBadge` (`Paid`), `#confBookingRef` (`ZH-XXXX`), `#confTimestamp`, `#confGuestName`, `#confGuestContact`, `#confSuiteName`, `#confDestination`, `#confCheckIn`, `#confCheckOut`, `#confStayMeta`, `#confMaskedCard`, itemized PKR breakdown (`#confRoomRent`, `#confAddons`, `#confSubtotal`, `#confTax`, `#confDiscountRow`, `#confTotalPaid`), and `#printReceiptBtn`.
- **`css/confirmation.css`:** Styles `.confirmation-card`, `.badge-paid`, `.confirmation-ref-box`, `.confirmation-detail-box`, `.receipt-breakdown`, and `@media print` rules hiding navbar, footer, and action buttons when printing.
- **`js/confirmation.js`:** Loads `"zahaaConfirmedBooking"` from `localStorage` (falling back to `getFallbackConfirmation()` labeled as a sample preview if opened directly), renders all reservation and payment fields, and wires `#printReceiptBtn` to `window.print()`.

---

## 3. Changes & Adjustments Made During Session

1. **Prototype Architecture Cleanup:** Initially created `css/styles.css` and `js/zahaa-booking.js` for the raw paper prototype, then replaced them with modular per-page files (`css/booking.css`, `js/booking.js`, `css/checkout.css`, `js/checkout.js`, `css/confirmation.css`, `js/confirmation.js`) to match team conventions.
2. **Timezone-Safe Date Parsing & Live Events (`js/booking.js`):** Switched from naive `new Date(str)` parsing to `parseLocalDate()` + `Date.UTC(...)` calendar-component diffing and attached both `"input"` and `"change"` listeners (plus `pageshow`) so totals recalculate reliably across browsers.
3. **100% Parity with Teammate's `pages/packages.html` & `js/packages.js`:** Replaced the temporary inline SVG dome emblem with the shared `../images/logo.jpeg` lockup, stripped duplicate `:root` tokens from page CSS files so they inherit directly from `../css/style.css`, expanded the booking suite list to all 6 suites, added 10% tax to `js/booking.js`, and synced all 6 promo codes and `"zahaaLastClaimedCode"` in `js/checkout.js`.
4. **Git Isolation (`git reset HEAD`):** Unstaged `css/style.css`, `images/logo.jpeg`, `js/packages.js`, and `pages/packages.html` so only student `26i-3269`'s 9 files were tracked for commit (`e836291`, `5ae4826`, `e04e98a`, `b84e6e9`, `6ce0ce2`).

---

## 4. Testing & Verification Done

- **Header & Footer Parity Checks (PowerShell):** Verified after line-ending normalization that `pages/booking.html`, `pages/checkout.html`, and `pages/confirmation.html` matched `pages/packages.html` (`header_exact=True`, `footer_exact=True` with `active` removed from `Deals`), and confirmed `OLD_CLASS_MATCHES=0` for legacy classes (`zahaa-dome-emblem`, `zahaa-brand-name`, `zahaa-footer-list`).
- **Asset & Content Verification (PowerShell):** Confirmed existence of `images/logo.jpeg`, `css/style.css`, `css/booking.css`, `css/checkout.css`, `css/confirmation.css`, `js/booking.js`, `js/checkout.js`, and `js/confirmation.js`; verified all 6 suites (`PKR 38,000`–`68,000 / night`), all 6 promo codes (`ZAHAA30`, `ZAHAA25`, `LAHORE25`, `HUNZA20`, `SWAT25`, `NARAN25`), `"zahaaBooking"`, `"zahaaConfirmedBooking"`, `"Paid"` badge, `#confBookingRef`, and `#printReceiptBtn`.
- **Limitation:** `node` and `python` were not installed in the shell `PATH`, so `node --check` and automated headless browser testing were not executed during this session.
