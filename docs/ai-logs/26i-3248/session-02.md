# AI Session Log — Session 02

**Student / Roll ID:** `26i-3248`  
**Project:** ZAHAA Hotels (`SE-B_Group10_ZAHAA-Hotels`)  
**Date:** 2026-11-27  
**Focus:** Trip Budget Calculator (`pages/calculator.html` & `js/calculator.js`)

---

## 1. Initial Prompt

> Create pages/calculator.html and js/calculator.js for 'ZAHAA Hotels' using HTML5, CSS3, Bootstrap 5 (via CDN), and Vanilla JavaScript. Link the existing ../css/style.css and copy the exact same top navbar and footer from pages/packages.html (including the ../images/logo.jpeg brand logo with the stacked 'ZAHAA' and 'HOTELS' text, and setting the 'Calculator' nav link as active). Build a clean, centered 'Trip Budget Calculator' section with subtitle 'Plan your perfect stay with instant transparent estimates.' inside a Soft Cream (#FAF8F5) card on the Warm Beige (#F5F2EB) background, featuring:
> 1. Destination Dropdown: Pakistani hotel locations with per-night base rates in PKR (Islamabad – PKR 18,000/night, Lahore – PKR 16,000/night, Murree – PKR 14,000/night, Hunza – PKR 22,000/night, Skardu – PKR 24,000/night).
> 2. Check-in Date & Check-out Date inputs (defaulting check-in to today or tomorrow, and validating that check-in is not in the past and check-out is strictly after check-in).
> 3. Number of Guests selector (1 to 6 guests, adding an extra guest surcharge of PKR 3,000/night for each guest above 2).
> 4. Room Tier selector (Standard – 1x base rate, Deluxe – +PKR 5,000/night, Royal Suite – +PKR 12,000/night) and Meal Plan selector (Room Only – PKR 0, Breakfast Included – +PKR 2,000/guest/night, All-Inclusive – +PKR 5,500/guest/night).
> 5. Promo Code input with an 'Apply' button that automatically checks localStorage for any promo code claimed on packages.html (as well as valid codes like WEEKEND20, FAMILY15, HONEYMOON25) and applies the percentage discount.
> 6. Full-width Olive Green (#4A5335) 'Calculate Budget' button and a dynamic Estimated Cost Breakdown card below it showing total nights, room charges, guest/meal add-ons, promo discount, and final total in formatted PKR, plus clear inline error messages if inputs are invalid. Do not use lorem ipsum

---

## 2. Reference Files Inspected

Before creating the new files, the following existing repository files were read:
- `pages/packages.html`: Used to copy the exact `<header>` top navigation bar and `<footer>` markup, CDN links (Bootstrap `5.3.3`, Google Fonts `Playfair Display` & `Plus Jakarta Sans`), and `../css/style.css` link.
- `css/style.css`: Checked shared CSS custom properties (`--zahaa-bg: #F5F2EB`, `--zahaa-card: #FAF8F5`, `--zahaa-olive: #4A5335`, `--zahaa-olive-hover: #3B4329`, `--zahaa-text: #2C3022`, etc.) and navbar/footer/button classes.
- `js/packages.js`: Inspected `localStorage` persistence and promo code definitions used when claiming deals on `pages/packages.html`:
  - `STORAGE_KEY = "zahaaClaimedDeals"` (array of claimed promo code strings)
  - `LAST_CODE_KEY = "zahaaLastClaimedCode"` (most recently claimed promo code string)
  - Deal codes defined: `ZAHAA30` (30%), `ZAHAA25` (25%), `LAHORE25` (25%), `HUNZA20` (20%), `SWAT25` (25%), `NARAN25` (25%).

---

## 3. Files Created

### 3.1 `pages/calculator.html`
- **Head & Assets:** HTML5 document linking Google Fonts (`Playfair Display` and `Plus Jakarta Sans`), Bootstrap `5.3.3` CSS & JS bundle via jsDelivr CDN, `../css/style.css`, and `../js/calculator.js`.
- **Navbar & Footer:** Copied directly from `pages/packages.html` (including `../images/logo.jpeg` and stacked `ZAHAA` / `HOTELS` brand text), with the `Deals` nav link deactivated and `Calculator` (`href="calculator.html"`) set to `class="nav-link zahaa-nav-link active" aria-current="page"`.
- **Calculator Card UI:** Centered `.calculator-card` (`#FAF8F5` Soft Cream surface on `#F5F2EB` Warm Beige body background) with:
  - Heading `Trip Budget Calculator` and subtitle `Plan your perfect stay with instant transparent estimates.`
  - Form `#budgetCalculatorForm` (`novalidate`) containing:
    - `#destinationSelect`: Islamabad, Lahore, Murree, Hunza, Skardu
    - `#guestsSelect`: `1` to `6` guests (default `2`)
    - `#checkInDate` and `#checkOutDate` (`type="date"`)
    - `#roomTierSelect`: `standard`, `deluxe`, `royal`
    - `#mealPlanSelect`: `room-only`, `breakfast`, `all-inclusive`
    - `#promoCodeInput`, `#applyPromoBtn`, `#promoFeedback`, and `#claimedPromoChips`
    - Full-width Olive Green (`#4A5335`) submit button `#calculateBudgetBtn` (`Calculate Budget`)
  - `#formValidationBanner` for form-level validation alert when invalid fields exist.
  - Dynamic `#costBreakdownCard` (`Estimated Cost Breakdown`) displaying stay summary, total nights, dates, room charges, guest & meal add-ons, subtotal, promo discount, and final total in `PKR`.

### 3.2 `js/calculator.js`
- Wrapped in an IIFE (`"use strict";`) and initialized on `DOMContentLoaded`.
- Manages default date initialization, `localStorage` promo lookup, field-by-field validation, pricing computation, and DOM rendering.

---

## 4. Calculation Logic

### 4.1 Rates & Surcharges
- **Destinations (`DESTINATION_RATES`, per night):**
  - `Islamabad`: `PKR 18,000`
  - `Lahore`: `PKR 16,000`
  - `Murree`: `PKR 14,000`
  - `Hunza`: `PKR 22,000`
  - `Skardu`: `PKR 24,000`
- **Room Tiers (`ROOM_TIERS`, surcharge per night):**
  - `standard`: `+PKR 0` (`1x` base rate)
  - `deluxe`: `+PKR 5,000`
  - `royal`: `+PKR 12,000`
- **Extra Guest Surcharge (`EXTRA_GUEST_RATE_PER_NIGHT`):**
  - First 2 guests included (`PKR 0`).
  - `PKR 3,000` per night for each guest above 2 (`Math.max(0, guests - 2) * 3000 * nights`).
- **Meal Plans (`MEAL_PLANS`, per guest per night):**
  - `room-only`: `PKR 0`
  - `breakfast`: `PKR 2,000`
  - `all-inclusive`: `PKR 5,500`
- **Promo Codes (`PROMO_CODES`, percentage off subtotal):**
  - Calculator promo codes: `WEEKEND20` (`20%`), `FAMILY15` (`15%`), `HONEYMOON25` (`25%`)
  - Claimable codes synced from `packages.html`: `ZAHAA30` (`30%`), `ZAHAA25` (`25%`), `LAHORE25` (`25%`), `HUNZA20` (`20%`), `SWAT25` (`25%`), `NARAN25` (`25%`)

### 4.2 Formulas
- `nights = Math.round((checkOutDate - checkInDate) / (24 * 60 * 60 * 1000))`
- `nightlyRoomRate = baseRatePerNight + roomTier.surchargePerNight`
- `roomCharges = nightlyRoomRate * nights`
- `extraGuestCharges = Math.max(0, guests - 2) * 3000 * nights`
- `mealCharges = mealPlan.perGuestPerNight * guests * nights`
- `totalAddOns = extraGuestCharges + mealCharges`
- `subtotal = roomCharges + totalAddOns`
- `promoDiscountAmount = Math.round((subtotal * discountPercent) / 100)`
- `finalTotal = subtotal - promoDiscountAmount`
- Amounts are formatted using `"PKR " + Math.round(Number(amount)).toLocaleString("en-PK")`.

---

## 5. Validation Rules & `localStorage` Behavior

- **Default Dates (`initializeDefaults()`):**
  - `checkInDate` defaults to today's local date (`min` set to today).
  - `checkOutDate` defaults to today + 2 days (`min` set to `checkInDate` + 1 day, updated dynamically when `checkInDate` changes).
  - Dates are parsed in local midnight time via `parseLocalDate()` to avoid UTC offset issues.
- **Validation (`validateInputs()`):**
  - `destination`: Must exist in `DESTINATION_RATES`.
  - `guests`: Must be an integer between `1` and `6`.
  - `checkInDate`: Must be a valid `YYYY-MM-DD` date and `>= today`.
  - `checkOutDate`: Must be a valid `YYYY-MM-DD` date and strictly `> checkInDate`.
  - `roomTier` and `mealPlan`: Must match valid keys in `ROOM_TIERS` / `MEAL_PLANS`.
  - Invalid fields receive Bootstrap `.is-invalid`, `aria-invalid="true"`, inline `.zahaa-error-text` messages, and `#formValidationBanner`; `#costBreakdownCard` is hidden (`d-none`) so stale totals are never shown for invalid inputs.
- **Promo Code & `localStorage` Sync (`getClaimedPromoCodes()`, `applyPromoCode()`):**
  - On load, reads `localStorage.getItem("zahaaLastClaimedCode")` and `localStorage.getItem("zahaaClaimedDeals")`.
  - If a valid claimed code is found, it auto-fills `#promoCodeInput`, applies the discount, displays a confirmation banner with a `Remove` button, and renders clickable quick-switch chips (`#claimedPromoChips`) for any claimed deals.
  - Clicking `Apply` (or pressing `Enter` in `#promoCodeInput`) trims/uppercases the input, validates against `PROMO_CODES`, shows inline `.is-success` or `.is-error` feedback, and recalculates the breakdown if visible.

---

## 6. Changes & Adjustments Made During Session

1. **Initial Creation:** Created `pages/calculator.html` and `js/calculator.js`.
2. **Date Change Reactivity Refinement (`js/calculator.js`):** Updated the `change` event listeners on `#checkInDate` and `#checkOutDate` so that whenever `#costBreakdownCard` is already visible, changing either date triggers `calculateAndRender(false)` (instead of only `validateInputs()`). This keeps the breakdown totals synchronized on valid date edits and hides the breakdown with inline errors if dates become invalid.

---

## 7. Verification Summary

- Checked via PowerShell after the final edit:
  - Header and footer HTML in `pages/calculator.html` matched `pages/packages.html` (with the active nav state moved from `Deals` to `Calculator`).
  - Confirmed `images/logo.jpeg`, `css/style.css`, and `js/calculator.js` exist at their linked paths.
  - Confirmed no `lorem` / `ipsum` placeholder text exists in `pages/calculator.html` or `js/calculator.js`.
  - Confirmed `zahaaClaimedDeals`, `zahaaLastClaimedCode`, and promo codes (`WEEKEND20`, `FAMILY15`, `HONEYMOON25`, `ZAHAA30`, etc.) are present in `js/calculator.js`.
- **Limitation:** `node` and `python` were not available in the workspace shell, so interactive browser/DOM execution was not run automatedly during the session.
