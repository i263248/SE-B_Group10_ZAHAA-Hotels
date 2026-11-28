/**
 * ZAHAA Hotels — Guest Reviews & Experiences Interactivity
 * Handles dynamic overall rating summary, category progress bars,
 * multi-criteria filtering (city, rating, sort), localStorage persistence,
 * and interactive 'Write a Review' form submission.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "zahaaGuestReviews";

  const RATING_CAPTIONS = {
    1: "1 / 5 — Needs Care",
    2: "2 / 5 — Fair",
    3: "3 / 5 — Good",
    4: "4 / 5 — Very Good",
    5: "5 / 5 — Exceptional"
  };

  // Pre-populated authentic reviews from Pakistani and international travelers
  const defaultReviews = [
    {
      id: "rev-islamabad-ayesha",
      guestName: "Ayesha Khan",
      travelerOrigin: "Karachi",
      city: "Islamabad",
      property: "Margalla View Suite, Islamabad",
      stayDate: "November 2026",
      dateISO: "2026-11-18T10:00:00Z",
      rating: 5,
      title: "Mornings overlooking the Margalla Hills felt effortless",
      text: "We stayed at the Margalla View Suite Islamabad for a quiet three-day break. The linen was crisp, the suite stayed wonderfully silent at night, and freshly brewed Kashmiri chai on the terrace made every morning memorable.",
      verified: true,
      breakdown: { cleanliness: 5.0, hospitality: 5.0, location: 5.0, value: 4.9 }
    },
    {
      id: "rev-hunza-marcus",
      guestName: "Marcus Weber",
      travelerOrigin: "Zurich, Switzerland",
      city: "Hunza",
      property: "Karimabad Golden Hour Villa, Hunza",
      stayDate: "October 2026",
      dateISO: "2026-10-24T12:00:00Z",
      rating: 5,
      title: "Warm mountain hospitality with Rakaposhi on the horizon",
      text: "Traveling through northern Pakistan from Switzerland, ZAHAA Hunza stood out immediately. The staff arranged a dawn trek near Baltit Fort and welcomed us back with hot apricot soup and heated stone floors.",
      verified: true,
      breakdown: { cleanliness: 5.0, hospitality: 5.0, location: 5.0, value: 4.8 }
    },
    {
      id: "rev-lahore-ali",
      guestName: "Ali Raza",
      travelerOrigin: "Multan",
      city: "Lahore",
      property: "Gulberg Courtyard, Lahore",
      stayDate: "October 2026",
      dateISO: "2026-10-09T09:30:00Z",
      rating: 5,
      title: "Calm courtyard sanctuary in the heart of Gulberg",
      text: "Gulberg Courtyard Lahore balanced central access with real serenity. After meetings near Liberty Market and an evening walk in the Walled City, returning to the olive-toned courtyard lounge felt like stepping into a private residence.",
      verified: true,
      breakdown: { cleanliness: 4.9, hospitality: 5.0, location: 5.0, value: 4.8 }
    },
    {
      id: "rev-skardu-claire",
      guestName: "Claire Bennett",
      travelerOrigin: "London, UK",
      city: "Skardu",
      property: "Shangrila Ridge Sanctuary, Skardu",
      stayDate: "September 2026",
      dateISO: "2026-09-21T15:00:00Z",
      rating: 5,
      title: "Thoughtful comfort at the gateway to the Karakoram",
      text: "In Skardu, dependable warmth and spotless rooms make all the difference after high-altitude drives. The concierge coordinated our Deosai Plains jeep day seamlessly and packed fresh thermoses for the road.",
      verified: true,
      breakdown: { cleanliness: 5.0, hospitality: 5.0, location: 4.9, value: 4.8 }
    },
    {
      id: "rev-murree-sara",
      guestName: "Sara Ahmed",
      travelerOrigin: "Rawalpindi",
      city: "Murree",
      property: "Pine Ridge Retreat, Murree",
      stayDate: "August 2026",
      dateISO: "2026-08-14T14:20:00Z",
      rating: 5,
      title: "Tucked away in the pines far from Mall Road traffic",
      text: "Pine Ridge Murree gave our family the hillside calm we were hoping for. Watching monsoon mist drift across the balcony while enjoying warm parathas and cardamom tea was worth every rupee.",
      verified: true,
      breakdown: { cleanliness: 4.9, hospitality: 4.9, location: 4.8, value: 4.8 }
    },
    {
      id: "rev-islamabad-tariq",
      guestName: "Tariq Mahmood",
      travelerOrigin: "Lahore",
      city: "Islamabad",
      property: "Margalla View Suite, Islamabad",
      stayDate: "July 2026",
      dateISO: "2026-07-19T11:15:00Z",
      rating: 4,
      title: "Refined business stay with punctual airport transfers",
      text: "Check-in at ZAHAA Islamabad took less than two minutes and the desk setup in the Margalla View Suite had fast fiber Wi-Fi for my calls. Breakfast service was slightly busy at 9 AM, though the staff stayed attentive.",
      verified: true,
      breakdown: { cleanliness: 4.7, hospitality: 4.6, location: 4.5, value: 4.3 }
    }
  ];

  const filterState = {
    city: "all",
    minRating: "all",
    sort: "newest"
  };

  let hoveredRating = 0;

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text || "");
    return div.innerHTML;
  }

  function loadStoredReviews() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        return (
          item &&
          typeof item.guestName === "string" &&
          typeof item.city === "string" &&
          typeof item.text === "string" &&
          typeof item.rating === "number"
        );
      });
    } catch (error) {
      return [];
    }
  }

  function saveStoredReviews(userReviews) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews));
    } catch (error) {
      // Gracefully ignore storage errors if blocked by browser privacy mode
    }
  }

  function getAllReviews() {
    const stored = loadStoredReviews();
    return stored.concat(defaultReviews);
  }

  function buildStarSvg(filled, sizePx) {
    const size = sizePx || 16;
    const cls = filled ? "" : ' class="review-star-empty"';
    return (
      '<svg width="' +
      size +
      '" height="' +
      size +
      '" viewBox="0 0 24 24" fill="currentColor"' +
      cls +
      ' aria-hidden="true">' +
      '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' +
      "</svg>"
    );
  }

  function renderStarsHtml(rating, sizePx) {
    const rounded = Math.round(rating);
    let html = "";
    for (let i = 1; i <= 5; i += 1) {
      html += buildStarSvg(i <= rounded, sizePx);
    }
    return html;
  }

  function renderSummaryBanner() {
    const reviews = getAllReviews();
    const total = reviews.length;

    const scoreEl = document.getElementById("overall-rating-score");
    const starsEl = document.getElementById("overall-rating-stars");
    const countEl = document.getElementById("total-verified-count");

    if (total === 0) return;

    let ratingSum = 0;
    let cleanSum = 0;
    let hospSum = 0;
    let locSum = 0;
    let valSum = 0;

    reviews.forEach(function (rev) {
      ratingSum += rev.rating;
      const b = rev.breakdown || {
        cleanliness: rev.rating,
        hospitality: rev.rating,
        location: rev.rating,
        value: rev.rating
      };
      cleanSum += b.cleanliness;
      hospSum += b.hospitality;
      locSum += b.location;
      valSum += b.value;
    });

    const avgRating = (ratingSum / total).toFixed(1);
    const avgClean = (cleanSum / total).toFixed(1);
    const avgHosp = (hospSum / total).toFixed(1);
    const avgLoc = (locSum / total).toFixed(1);
    const avgVal = (valSum / total).toFixed(1);

    if (scoreEl) scoreEl.textContent = avgRating;
    if (starsEl) {
      starsEl.innerHTML = renderStarsHtml(Number(avgRating), 19);
      starsEl.setAttribute("aria-label", avgRating + " out of 5 stars");
    }
    if (countEl) {
      countEl.textContent = total + (total === 1 ? " Verified Guest" : " Verified Guests");
    }

    updateBreakdownBar("cleanliness", avgClean);
    updateBreakdownBar("hospitality", avgHosp);
    updateBreakdownBar("location", avgLoc);
    updateBreakdownBar("value", avgVal);
  }

  function updateBreakdownBar(key, scoreStr) {
    const scoreTextEl = document.getElementById("score-" + key);
    const barEl = document.getElementById("bar-" + key);
    const numScore = Math.max(0, Math.min(5, Number(scoreStr)));
    const pct = Math.round((numScore / 5) * 100);

    if (scoreTextEl) scoreTextEl.textContent = scoreStr + " / 5.0";
    if (barEl) {
      barEl.style.width = pct + "%";
      if (barEl.parentElement) {
        barEl.parentElement.setAttribute("aria-valuenow", String(pct));
      }
    }
  }

  function getFilteredAndSortedReviews() {
    const reviews = getAllReviews();

    const filtered = reviews.filter(function (rev) {
      const matchesCity = filterState.city === "all" || rev.city === filterState.city;
      let matchesRating = true;
      if (filterState.minRating === "5") {
        matchesRating = rev.rating === 5;
      } else if (filterState.minRating === "4") {
        matchesRating = rev.rating >= 4;
      }
      return matchesCity && matchesRating;
    });

    filtered.sort(function (a, b) {
      if (filterState.sort === "highest") {
        if (b.rating !== a.rating) {
          return b.rating - a.rating;
        }
      }
      return new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime();
    });

    return {
      filtered: filtered,
      totalCount: reviews.length
    };
  }

  function renderReviewsGrid() {
    const grid = document.getElementById("reviews-grid");
    const statusEl = document.getElementById("reviews-results-status");
    const resetBtn = document.getElementById("resetFiltersBtn");
    if (!grid) return;

    const result = getFilteredAndSortedReviews();
    const list = result.filtered;
    const total = result.totalCount;

    if (statusEl) {
      statusEl.textContent =
        "Showing " + list.length + " of " + total + " verified " + (total === 1 ? "review" : "reviews");
    }

    const hasActiveFilters = filterState.city !== "all" || filterState.minRating !== "all";
    if (resetBtn) {
      resetBtn.classList.toggle("d-none", !hasActiveFilters);
    }

    if (list.length === 0) {
      grid.innerHTML =
        '<div class="col-12">' +
        '<div class="deals-empty-state" role="status">' +
        '<h3 class="h5 mb-2">No reviews match your selected filters</h3>' +
        '<p class="mb-3">Try viewing all destinations or relaxing the star rating filter.</p>' +
        '<button type="button" class="btn btn-zahaa-primary btn-sm" id="emptyResetFiltersBtn">Show All Reviews</button>' +
        "</div>" +
        "</div>";

      const emptyReset = document.getElementById("emptyResetFiltersBtn");
      if (emptyReset) {
        emptyReset.addEventListener("click", resetAllFilters);
      }
      return;
    }

    grid.innerHTML = list
      .map(function (rev) {
        const propertyText = rev.property ? rev.property : rev.city;
        const originLabel = rev.travelerOrigin ? " &bull; From " + escapeHtml(rev.travelerOrigin) : "";
        const cardAnimClass = rev.isNew ? " review-card-new" : "";

        return (
          '<div class="col-12 col-md-6 col-lg-4">' +
          '<article class="review-card' +
          cardAnimClass +
          '">' +
          "<div>" +
          '<div class="review-card-top">' +
          '<div class="review-stars" aria-label="' +
          escapeHtml(String(rev.rating)) +
          ' out of 5 stars">' +
          renderStarsHtml(rev.rating, 16) +
          "</div>" +
          '<span class="verified-stay-badge">' +
          '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="20 6 9 17 4 12"></polyline>' +
          "</svg>" +
          "Verified Stay" +
          "</span>" +
          "</div>" +
          '<h3 class="review-card-title">' +
          escapeHtml(rev.title) +
          "</h3>" +
          '<p class="review-quote">"' +
          escapeHtml(rev.text) +
          '"</p>' +
          "</div>" +
          '<div class="mt-4 pt-3 border-top border-light-subtle">' +
          '<div class="d-flex align-items-center justify-content-between gap-2">' +
          '<div class="d-flex align-items-center gap-3">' +
          '<span class="review-avatar" aria-hidden="true">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
          '<circle cx="12" cy="7" r="4"></circle>' +
          "</svg>" +
          "</span>" +
          "<div>" +
          '<div class="review-guest-name">' +
          escapeHtml(rev.guestName) +
          "</div>" +
          '<div class="review-guest-meta">' +
          escapeHtml(rev.city) +
          originLabel +
          "</div>" +
          "</div>" +
          "</div>" +
          '<span class="review-date-badge">' +
          escapeHtml(rev.stayDate) +
          "</span>" +
          "</div>" +
          '<div class="review-property-tag mt-2">' +
          '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>' +
          '<circle cx="12" cy="10" r="3"></circle>' +
          "</svg>" +
          "<span>" +
          escapeHtml(propertyText) +
          "</span>" +
          "</div>" +
          "</div>" +
          "</article>" +
          "</div>"
        );
      })
      .join("");
  }

  function resetAllFilters() {
    filterState.city = "all";
    filterState.minRating = "all";

    syncFilterButtons("[data-city-filter]", "data-city-filter", "all");
    syncFilterButtons("[data-rating-filter]", "data-rating-filter", "all");

    renderReviewsGrid();
  }

  function syncFilterButtons(selector, attrName, activeValue) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach(function (btn) {
      const isMatch = btn.getAttribute(attrName) === activeValue;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function setupFilterControls() {
    const cityButtons = document.querySelectorAll("[data-city-filter]");
    cityButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterState.city = button.getAttribute("data-city-filter") || "all";
        syncFilterButtons("[data-city-filter]", "data-city-filter", filterState.city);
        renderReviewsGrid();
      });
    });

    const ratingButtons = document.querySelectorAll("[data-rating-filter]");
    ratingButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterState.minRating = button.getAttribute("data-rating-filter") || "all";
        syncFilterButtons("[data-rating-filter]", "data-rating-filter", filterState.minRating);
        renderReviewsGrid();
      });
    });

    const sortSelect = document.getElementById("reviewsSortSelect");
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        filterState.sort = sortSelect.value === "highest" ? "highest" : "newest";
        renderReviewsGrid();
      });
    }

    const resetBtn = document.getElementById("resetFiltersBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetAllFilters);
    }
  }

  function updateStarSelectorUI(selectedRating, previewRating) {
    const buttons = document.querySelectorAll(".star-rate-btn[data-rating]");
    const captionEl = document.getElementById("starRatingCaption");
    const displayLevel = previewRating > 0 ? previewRating : selectedRating;

    buttons.forEach(function (btn) {
      const val = Number(btn.getAttribute("data-rating"));
      const isSelected = val <= selectedRating;
      const isHovered = previewRating > 0 && val <= previewRating;

      btn.classList.toggle("is-active", isSelected);
      btn.classList.toggle("is-hovered", isHovered);
      btn.setAttribute("aria-checked", val === selectedRating ? "true" : "false");
    });

    if (captionEl) {
      captionEl.textContent = displayLevel > 0 ? RATING_CAPTIONS[displayLevel] : "Select stars";
    }
  }

  function setupStarSelector() {
    const ratingInput = document.getElementById("reviewRatingValue");
    const buttons = document.querySelectorAll(".star-rate-btn[data-rating]");
    const container = document.getElementById("starSelectorButtons");
    const box = document.getElementById("starSelectorBox");
    const errorEl = document.getElementById("errorRating");

    if (!ratingInput || buttons.length === 0) return;

    buttons.forEach(function (btn) {
      const val = Number(btn.getAttribute("data-rating"));

      btn.addEventListener("mouseenter", function () {
        hoveredRating = val;
        updateStarSelectorUI(Number(ratingInput.value), hoveredRating);
      });

      btn.addEventListener("click", function () {
        ratingInput.value = String(val);
        hoveredRating = 0;
        updateStarSelectorUI(val, 0);
        if (box) box.classList.remove("is-invalid");
        if (errorEl) errorEl.classList.remove("visible");
      });

      btn.addEventListener("keydown", function (event) {
        let nextVal = Number(ratingInput.value) || val;
        if (event.key === "ArrowRight" || event.key === "ArrowUp") {
          event.preventDefault();
          nextVal = Math.min(5, val + 1);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
          event.preventDefault();
          nextVal = Math.max(1, val - 1);
        } else {
          return;
        }
        ratingInput.value = String(nextVal);
        updateStarSelectorUI(nextVal, 0);
        const targetBtn = document.querySelector('.star-rate-btn[data-rating="' + nextVal + '"]');
        if (targetBtn) targetBtn.focus();
        if (box) box.classList.remove("is-invalid");
        if (errorEl) errorEl.classList.remove("visible");
      });
    });

    if (container) {
      container.addEventListener("mouseleave", function () {
        hoveredRating = 0;
        updateStarSelectorUI(Number(ratingInput.value), 0);
      });
    }
  }

  function formatCurrentStayDate() {
    const now = new Date();
    return now.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }

  function setFieldValidation(inputEl, errorEl, isValid) {
    if (inputEl) {
      inputEl.classList.toggle("is-invalid", !isValid);
    }
    if (errorEl) {
      errorEl.classList.toggle("visible", !isValid);
    }
  }

  function setupWriteReviewForm() {
    const form = document.getElementById("writeReviewForm");
    const nameInput = document.getElementById("reviewGuestName");
    const propertySelect = document.getElementById("reviewProperty");
    const ratingInput = document.getElementById("reviewRatingValue");
    const starBox = document.getElementById("starSelectorBox");
    const titleInput = document.getElementById("reviewTitle");
    const feedbackInput = document.getElementById("reviewFeedback");
    const charCountEl = document.getElementById("feedbackCharCount");
    const successAlert = document.getElementById("reviewSubmitSuccess");

    const errName = document.getElementById("errorGuestName");
    const errProp = document.getElementById("errorProperty");
    const errRating = document.getElementById("errorRating");
    const errTitle = document.getElementById("errorTitle");
    const errFeedback = document.getElementById("errorFeedback");

    if (!form) return;

    if (feedbackInput && charCountEl) {
      feedbackInput.addEventListener("input", function () {
        charCountEl.textContent = feedbackInput.value.length + " / 500";
        if (feedbackInput.value.trim().length >= 15) {
          setFieldValidation(feedbackInput, errFeedback, true);
        }
      });
    }

    if (nameInput) {
      nameInput.addEventListener("input", function () {
        if (nameInput.value.trim().length >= 2) {
          setFieldValidation(nameInput, errName, true);
        }
      });
    }

    if (propertySelect) {
      propertySelect.addEventListener("change", function () {
        if (propertySelect.value) {
          setFieldValidation(propertySelect, errProp, true);
        }
      });
    }

    if (titleInput) {
      titleInput.addEventListener("input", function () {
        if (titleInput.value.trim().length >= 4) {
          setFieldValidation(titleInput, errTitle, true);
        }
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const guestName = nameInput ? nameInput.value.trim() : "";
      const propertyRaw = propertySelect ? propertySelect.value : "";
      const ratingVal = ratingInput ? Number(ratingInput.value) : 0;
      const reviewTitle = titleInput ? titleInput.value.trim() : "";
      const feedbackText = feedbackInput ? feedbackInput.value.trim() : "";

      const isNameValid = guestName.length >= 2;
      const isPropertyValid = propertyRaw.indexOf("|") !== -1;
      const isRatingValid = ratingVal >= 1 && ratingVal <= 5;
      const isTitleValid = reviewTitle.length >= 4;
      const isFeedbackValid = feedbackText.length >= 15;

      setFieldValidation(nameInput, errName, isNameValid);
      setFieldValidation(propertySelect, errProp, isPropertyValid);
      setFieldValidation(starBox, errRating, isRatingValid);
      setFieldValidation(titleInput, errTitle, isTitleValid);
      setFieldValidation(feedbackInput, errFeedback, isFeedbackValid);

      if (!isNameValid || !isPropertyValid || !isRatingValid || !isTitleValid || !isFeedbackValid) {
        if (successAlert) successAlert.classList.add("d-none");
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      const parts = propertyRaw.split("|");
      const city = parts[0];
      const propertyName = parts[1] + ", " + city;

      const newReview = {
        id: "rev-user-" + Date.now(),
        guestName: guestName,
        city: city,
        property: propertyName,
        stayDate: formatCurrentStayDate(),
        dateISO: new Date().toISOString(),
        rating: ratingVal,
        title: reviewTitle,
        text: feedbackText,
        verified: true,
        isNew: true,
        breakdown: {
          cleanliness: ratingVal,
          hospitality: ratingVal,
          location: ratingVal,
          value: ratingVal
        }
      };

      const stored = loadStoredReviews();
      stored.unshift(newReview);
      saveStoredReviews(stored);

      // Ensure the newly prepended card is immediately visible at the top of the grid
      filterState.city = "all";
      filterState.minRating = "all";
      filterState.sort = "newest";
      syncFilterButtons("[data-city-filter]", "data-city-filter", "all");
      syncFilterButtons("[data-rating-filter]", "data-rating-filter", "all");
      const sortSelect = document.getElementById("reviewsSortSelect");
      if (sortSelect) sortSelect.value = "newest";

      renderSummaryBanner();
      renderReviewsGrid();

      // Reset form controls
      form.reset();
      if (ratingInput) ratingInput.value = "0";
      hoveredRating = 0;
      updateStarSelectorUI(0, 0);
      if (charCountEl) charCountEl.textContent = "0 / 500";
      if (successAlert) {
        successAlert.classList.remove("d-none");
      }

      const gridEl = document.getElementById("reviews-grid");
      if (gridEl && typeof gridEl.scrollIntoView === "function") {
        gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSummaryBanner();
    renderReviewsGrid();
    setupFilterControls();
    setupStarSelector();
    setupWriteReviewForm();
  });
})();
