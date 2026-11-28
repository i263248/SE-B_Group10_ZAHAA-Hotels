# AI Session Log — Session 03

**Student / Roll ID:** `26i-3248`  
**Project:** ZAHAA Hotels (`SE-B_Group10_ZAHAA-Hotels`)  
**Date:** 2026-11-28  
**Focus:** Guest Reviews & Experiences (`pages/reviews.html` & `js/reviews.js`)

---

## 1. Initial Prompt

> Create pages/reviews.html and js/reviews.js for 'ZAHAA Hotels' using HTML5, CSS3, Bootstrap 5 (via CDN), and Vanilla JavaScript. Link the existing ../css/style.css and copy the exact same top navbar and footer from pages/packages.html (including the ../images/logo.jpeg brand logo with the stacked 'ZAHAA' and 'HOTELS' text, and setting the 'Reviews' nav link as active). Build a clean, refined 'Guest Reviews & Experiences' page on the Warm Beige (#F5F2EB) background with Soft Cream (#FAF8F5) cards and Olive Green (#4A5335) accents, featuring:
> 1. Overall Rating Summary Banner: Displays overall rating (e.g., 4.9 / 5.0 with 5 gold/olive stars), total verified guest count, and rating breakdown progress bars (Cleanliness, Hospitality, Location, Value).
> 2. Interactive Filter Bar: Filter reviews by City (All, Islamabad, Lahore, Murree, Hunza, Skardu) and Star Rating (All Ratings, 5 Stars, 4 Stars & Above), plus a Sort dropdown (Newest First, Highest Rated).
> 3. Verified Guest Review Cards Grid: Pre-populated with 6 realistic, authentic reviews from Pakistani and international travelers (mentioning specific suites/locations like Margalla View Suite Islamabad, Gulberg Courtyard Lahore, Pine Ridge Murree, Hunza, and Skardu), showing guest name, city visited, stay date, star rating, verified badge, and review text.
> 4. 'Write a Review' Interactive Form: Inside a Soft Cream (#FAF8F5) card allowing guests to enter their Name, City/Property visited, clickable 1–5 Star Rating selector, Review Title, and Feedback text. Submitting validates inputs, saves the new review to localStorage, updates the overall rating summary dynamically, and immediately prepends the new review card to the grid without reloading the page. Do not use lorem ipsum

---

## 2. Reference Files Inspected

Before creating the new files, the following existing repository files were read:
- `pages/packages.html`: Used to copy the exact `<header>` top navigation bar and `<footer>` markup, CDN links (Bootstrap `5.3.3`, Google Fonts `Playfair Display` & `Plus Jakarta Sans`), `../css/style.css` link, and shared `.review-card` / `.btn-filter` markup patterns.
- `css/style.css`: Checked shared CSS custom properties (`--zahaa-bg: #F5F2EB`, `--zahaa-card: #FAF8F5`, `--zahaa-olive: #4A5335`, `--zahaa-olive-hover: #3B4329`, `--zahaa-text: #2C3022`, `--zahaa-star: #C6933A`, etc.) and reusable card/button/review classes.
- `js/packages.js`: Referenced for IIFE module pattern (`"use strict";`), `escapeHtml()` sanitization helper, `localStorage` error handling, and `.btn-filter` toggle behavior.
- `pages/calculator.html`: Inspected how page-specific `<style>` blocks and inline form validation styles (`.zahaa-form-label`, `.zahaa-input`, `.zahaa-select`, `.zahaa-error-text`) are structured alongside `../css/style.css`.

---

## 3. Files Created

### 3.1 `pages/reviews.html`
- **Head & Assets:** HTML5 document linking Google Fonts (`Playfair Display` and `Plus Jakarta Sans`), Bootstrap `5.3.3` CSS & JS bundle via jsDelivr CDN, `../css/style.css`, and `../js/reviews.js`.
- **Navbar & Footer:** Copied from `pages/packages.html` (including `../images/logo.jpeg` and stacked `ZAHAA` / `HOTELS` brand text), with the `Deals` nav link deactivated and `Reviews` (`href="reviews.html"`) set to `class="nav-link zahaa-nav-link active" aria-current="page"`.
- **Overall Rating Summary Banner (`.rating-summary-banner`):**
  - Left Olive Green (`#4A5335`) `.rating-score-panel` displaying `#overall-rating-score` (out of `/ 5.0`), dynamic star icons (`#overall-rating-stars`), and `#total-verified-count` pill.
  - Right Soft Cream (`#FAF8F5`) `.rating-breakdown-panel` with a `Write a Review` anchor button and 4 Olive Green progress bars:
    - Cleanliness (`#score-cleanliness`, `#bar-cleanliness`)
    - Hospitality (`#score-hospitality`, `#bar-hospitality`)
    - Location (`#score-location`, `#bar-location`)
    - Value (`#score-value`, `#bar-value`)
- **Interactive Filter Bar (`.reviews-filter-bar`):**
  - City pills (`[data-city-filter]`): `All`, `Islamabad`, `Lahore`, `Murree`, `Hunza`, `Skardu`.
  - Star Rating pills (`[data-rating-filter]`): `All Ratings` (`all`), `5 Stars` (`5`), `4 Stars & Above` (`4`).
  - Sort dropdown (`#reviewsSortSelect`): `Newest First` (`newest`), `Highest Rated` (`highest`).
  - Live result status (`#reviews-results-status`) and conditional `#resetFiltersBtn`.
- **Verified Guest Review Cards Grid (`#reviews-grid`):**
  - Responsive Bootstrap grid (`.row.g-4`, `col-12 col-md-6 col-lg-4`) populated dynamically by `js/reviews.js`.
- **'Write a Review' Form (`#write-review-section` / `#writeReviewForm`):**
  - Soft Cream `.write-review-card` containing:
    - `#reviewGuestName` (text input)
    - `#reviewProperty` (select with `Islamabad — Margalla View Suite`, `Lahore — Gulberg Courtyard`, `Murree — Pine Ridge Retreat`, `Hunza — Karimabad Golden Hour Villa`, `Skardu — Shangrila Ridge Sanctuary`)
    - `#starSelectorBox` / `#starSelectorButtons` (5 interactive `.star-rate-btn` radio buttons synced to `#reviewRatingValue` and `#starRatingCaption`)
    - `#reviewTitle` (text input)
    - `#reviewFeedback` (textarea with `#feedbackCharCount` `0 / 500` counter)
    - Inline error containers (`#errorGuestName`, `#errorProperty`, `#errorRating`, `#errorTitle`, `#errorFeedback`) and submission alert (`#reviewSubmitSuccess`).

### 3.2 `js/reviews.js`
- Wrapped in an IIFE (`"use strict";`) and initialized on `DOMContentLoaded`.
- Pre-populated `defaultReviews` array with 6 authentic reviews covering Pakistani and international travelers:
  1. **Ayesha Khan** (Karachi) — `Margalla View Suite, Islamabad` (`5` stars, `November 2026`)
  2. **Marcus Weber** (Zurich, Switzerland) — `Karimabad Golden Hour Villa, Hunza` (`5` stars, `October 2026`)
  3. **Ali Raza** (Multan) — `Gulberg Courtyard, Lahore` (`5` stars, `October 2026`)
  4. **Claire Bennett** (London, UK) — `Shangrila Ridge Sanctuary, Skardu` (`5` stars, `September 2026`)
  5. **Sara Ahmed** (Rawalpindi) — `Pine Ridge Retreat, Murree` (`5` stars, `August 2026`)
  6. **Tariq Mahmood** (Lahore) — `Margalla View Suite, Islamabad` (`4` stars, `July 2026`)

---

## 4. Filtering & Rating Summary Logic

### 4.1 Dynamic Summary Banner (`renderSummaryBanner()`, `updateBreakdownBar()`)
- Combines `localStorage` reviews and `defaultReviews` via `getAllReviews()`.
- Computes arithmetic averages across all reviews for:
  - Overall rating (`ratingSum / total`, formatted to 1 decimal place — initially `4.8 / 5.0` across `6 Verified Guests`).
  - Category averages (`cleanliness`, `hospitality`, `location`, `value`) using each review's `breakdown` object (initially `4.9`, `4.9`, `4.8`, `4.7`).
- Updates progress bar widths (`Math.round((numScore / 5) * 100) + "%"`) and `aria-valuenow` attributes dynamically.

### 4.2 Filtering & Sorting (`getFilteredAndSortedReviews()`, `renderReviewsGrid()`)
- Maintains `filterState = { city: "all", minRating: "all", sort: "newest" }`.
- **City Filter:** Matches `rev.city === filterState.city` when not `"all"`.
- **Star Rating Filter:**
  - `"5"`: `rev.rating === 5`
  - `"4"`: `rev.rating >= 4`
  - `"all"`: all ratings
- **Sorting:**
  - `"newest"`: descending timestamp (`new Date(b.dateISO) - new Date(a.dateISO)`).
  - `"highest"`: descending `rating`, breaking ties by newest `dateISO`.
- **Empty State & Reset:** Displays an empty state card with `#emptyResetFiltersBtn` if no reviews match, and toggles `#resetFiltersBtn` whenever a city or rating filter is active.

---

## 5. `localStorage` Review Submission & Validation

- **Storage Key:** `STORAGE_KEY = "zahaaGuestReviews"`.
- **Safe Loading (`loadStoredReviews()`):** Parses JSON from `localStorage` inside `try/catch` and filters for valid review objects (`guestName`, `city`, `text`, numeric `rating`). User-submitted reviews are prepended ahead of `defaultReviews`.
- **Star Selector (`setupStarSelector()`):** Supports hover preview (`mouseenter` / `mouseleave`), click selection, and keyboard navigation (`ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown`) with live rating captions (`RATING_CAPTIONS` from `1 / 5 — Needs Care` to `5 / 5 — Exceptional`).
- **Validation (`setupWriteReviewForm()`):**
  - `guestName`: trimmed length `>= 2`
  - `propertyRaw`: selected option containing `"|"` (`City|Property`)
  - `ratingVal`: between `1` and `5`
  - `reviewTitle`: trimmed length `>= 4`
  - `feedbackText`: trimmed length `>= 15`
  - Invalid fields receive `.is-invalid` and inline `.zahaa-error-text.visible` errors, focusing the first invalid element.
- **Submission Behavior:**
  - Builds a verified review object with current `stayDate`, `dateISO`, `isNew: true`, and `breakdown` scores matching `ratingVal`.
  - Saves via `stored.unshift(newReview)` and `saveStoredReviews(stored)`.
  - Resets active filters to `"all"` and sort to `"newest"` so the newly prepended review card immediately renders at the top of `#reviews-grid` with a subtle `.review-card-new` animation.
  - Recalculates the summary banner and progress bars, resets the form, shows `#reviewSubmitSuccess`, and scrolls smoothly to `#reviews-grid`.
  - Sanitizes all rendered user strings through `escapeHtml()`.

---

## 6. Verification Summary

- Verified via PowerShell after the final edit:
  - Confirmed all `getElementById` targets referenced in `js/reviews.js` (including `score-*` and `bar-*` breakdown elements) exist in `pages/reviews.html` (`Missing IDs:` empty).
  - Confirmed `images/logo.jpeg` and `css/style.css` exist at their linked paths (`Logo exists: True | CSS exists: True`).
  - Confirmed zero placeholder text (`Has Lorem: False`).
  - Confirmed `Reviews` nav link is set active (`Reviews active link set: True`) and `Deals` active class was removed (`Deals active removed: True`).
  - Checked `git status --short` showing untracked `js/reviews.js` and `pages/reviews.html`.
- **Limitation:** `node` and `python` were unavailable in the workspace shell (`node` not recognized, `python.exe` inaccessible), so `node --check` and automated browser/DOM execution were not run during the session.
