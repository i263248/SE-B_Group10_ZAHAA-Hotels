/**
 * ZAHAA Hotels — Trip Budget Calculator
 * Handles destination rate lookup, date validation, guest & room tier surcharges,
 * meal plan pricing, promo code validation + localStorage sync from packages.html,
 * and dynamic PKR cost breakdown rendering.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "zahaaClaimedDeals";
  const LAST_CODE_KEY = "zahaaLastClaimedCode";
  const EXTRA_GUEST_RATE_PER_NIGHT = 3000;
  const MS_PER_DAY = 24 * 60 * 60 * 1000;

  const DESTINATION_RATES = {
    Islamabad: 18000,
    Lahore: 16000,
    Murree: 14000,
    Hunza: 22000,
    Skardu: 24000
  };

  const DESTINATION_SUITE_MAP = {
    Islamabad: "islamabad-margalla-weekend",
    Lahore: "lahore-heritage-weekend",
    Murree: "murree-pine-family",
    Hunza: "hunza-karimabad-honeymoon",
    Skardu: "hunza-karimabad-honeymoon"
  };

  const ROOM_TIERS = {
    standard: { label: "Standard", surchargePerNight: 0 },
    deluxe: { label: "Deluxe", surchargePerNight: 5000 },
    royal: { label: "Royal Suite", surchargePerNight: 12000 }
  };

  const MEAL_PLANS = {
    "room-only": { label: "Room Only", perGuestPerNight: 0 },
    breakfast: { label: "Breakfast Included", perGuestPerNight: 2000 },
    "all-inclusive": { label: "All-Inclusive", perGuestPerNight: 5500 }
  };

  const PROMO_CODES = {
    WEEKEND20: { percent: 20, label: "Weekend Escape" },
    FAMILY15: { percent: 15, label: "Family Package" },
    HONEYMOON25: { percent: 25, label: "Honeymoon Special" },
    ZAHAA30: { percent: 30, label: "Margalla View Weekend Deal" },
    ZAHAA25: { percent: 25, label: "Pine Ridge Family Deal" },
    LAHORE25: { percent: 25, label: "Lahore Heritage Weekend Deal" },
    HUNZA20: { percent: 20, label: "Hunza Golden Hour Deal" },
    SWAT25: { percent: 25, label: "Swat Valley Family Deal" },
    NARAN25: { percent: 25, label: "Naran Riverside Honeymoon Deal" }
  };

  let activePromo = null;

  function formatPKR(amount) {
    return "PKR " + Math.round(Number(amount)).toLocaleString("en-PK");
  }

  function toInputDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function parseLocalDate(dateString) {
    if (!dateString || !/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return null;
    }
    const parts = dateString.split("-").map(Number);
    const parsed = new Date(parts[0], parts[1] - 1, parts[2]);
    if (
      parsed.getFullYear() !== parts[0] ||
      parsed.getMonth() !== parts[1] - 1 ||
      parsed.getDate() !== parts[2]
    ) {
      return null;
    }
    parsed.setHours(0, 0, 0, 0);
    return parsed;
  }

  function getTodayLocal() {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }

  function formatReadableDate(date) {
    return date.toLocaleDateString("en-PK", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function getClaimedPromoCodes() {
    const codes = [];
    try {
      const lastCode = localStorage.getItem(LAST_CODE_KEY);
      if (lastCode) {
        const normalizedLast = lastCode.trim().toUpperCase();
        if (PROMO_CODES[normalizedLast]) {
          codes.push(normalizedLast);
        }
      }

      const rawList = localStorage.getItem(STORAGE_KEY);
      if (rawList) {
        const parsed = JSON.parse(rawList);
        if (Array.isArray(parsed)) {
          parsed.forEach(function (item) {
            if (typeof item === "string") {
              const normalized = item.trim().toUpperCase();
              if (PROMO_CODES[normalized] && !codes.includes(normalized)) {
                codes.push(normalized);
              }
            }
          });
        }
      }
    } catch (error) {
      // Gracefully ignore storage errors if blocked by browser privacy settings
    }
    return codes;
  }

  function setFieldError(inputEl, errorEl, message) {
    if (inputEl) {
      if (message) {
        inputEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.classList.remove("is-invalid");
        inputEl.removeAttribute("aria-invalid");
      }
    }

    if (errorEl) {
      errorEl.textContent = message || "";
      errorEl.classList.toggle("visible", Boolean(message));
    }
  }

  function setPromoFeedback(type, message, showClearBtn) {
    const feedbackEl = document.getElementById("promoFeedback");
    if (!feedbackEl) return;

    feedbackEl.classList.remove("is-success", "is-error");
    feedbackEl.innerHTML = "";

    if (!message) {
      return;
    }

    if (type === "success") {
      feedbackEl.classList.add("is-success");
      const textSpan = document.createElement("span");
      textSpan.textContent = message;
      feedbackEl.appendChild(textSpan);

      if (showClearBtn) {
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-sm btn-link text-decoration-none p-0 fw-semibold";
        removeBtn.style.color = "#4A5335";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
          clearActivePromo();
        });
        feedbackEl.appendChild(removeBtn);
      }
    } else {
      feedbackEl.classList.add("is-error");
      feedbackEl.textContent = message;
    }
  }

  function updateClaimedChipsUI(claimedCodes) {
    const chipsWrap = document.getElementById("claimedPromoChips");
    if (!chipsWrap) return;

    if (!claimedCodes.length) {
      chipsWrap.classList.add("d-none");
      chipsWrap.innerHTML = "";
      return;
    }

    chipsWrap.classList.remove("d-none");
    chipsWrap.innerHTML = '<span class="small text-muted me-1">Claimed from Deals:</span>';

    claimedCodes.forEach(function (code) {
      const promoInfo = PROMO_CODES[code];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "claimed-chip-btn" + (activePromo && activePromo.code === code ? " active" : "");
      chip.textContent = code + " (" + promoInfo.percent + "% OFF)";
      chip.addEventListener("click", function () {
        const promoInput = document.getElementById("promoCodeInput");
        if (promoInput) promoInput.value = code;
        applyPromoCode(code, false);
      });
      chipsWrap.appendChild(chip);
    });
  }

  function clearActivePromo() {
    activePromo = null;
    const promoInput = document.getElementById("promoCodeInput");
    if (promoInput) {
      promoInput.value = "";
      promoInput.classList.remove("is-invalid");
    }
    setPromoFeedback("", "", false);
    updateClaimedChipsUI(getClaimedPromoCodes());

    const breakdownCard = document.getElementById("costBreakdownCard");
    if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
      calculateAndRender(false);
    }
  }

  function applyPromoCode(rawCode, fromAutoStorage) {
    const promoInput = document.getElementById("promoCodeInput");
    const candidate = (rawCode !== undefined ? rawCode : promoInput ? promoInput.value : "").trim().toUpperCase();

    if (!candidate) {
      const storedCodes = getClaimedPromoCodes();
      if (storedCodes.length > 0 && !fromAutoStorage) {
        const storedCode = storedCodes[0];
        if (promoInput) promoInput.value = storedCode;
        return applyPromoCode(storedCode, true);
      }

      activePromo = null;
      if (promoInput) promoInput.classList.add("is-invalid");
      setPromoFeedback(
        "error",
        "Please enter a promo code (e.g. WEEKEND20, FAMILY15, HONEYMOON25) or claim one on the Deals page.",
        false
      );
      updateClaimedChipsUI(storedCodes);
      return false;
    }

    const matchedPromo = PROMO_CODES[candidate];
    if (!matchedPromo) {
      activePromo = null;
      if (promoInput) promoInput.classList.add("is-invalid");
      setPromoFeedback(
        "error",
        'Promo code "' + candidate + '" is not valid. Try WEEKEND20, FAMILY15, HONEYMOON25, or claim an active deal.',
        false
      );
      updateClaimedChipsUI(getClaimedPromoCodes());

      const breakdownCard = document.getElementById("costBreakdownCard");
      if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
        calculateAndRender(false);
      }
      return false;
    }

    activePromo = {
      code: candidate,
      percent: matchedPromo.percent,
      label: matchedPromo.label
    };

    if (promoInput) {
      promoInput.value = candidate;
      promoInput.classList.remove("is-invalid");
    }

    const prefix = fromAutoStorage ? "Claimed deal auto-applied: " : "Promo applied: ";
    setPromoFeedback(
      "success",
      prefix + candidate + " (" + matchedPromo.percent + "% off — " + matchedPromo.label + ")",
      true
    );
    updateClaimedChipsUI(getClaimedPromoCodes());

    const breakdownCard = document.getElementById("costBreakdownCard");
    if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
      calculateAndRender(false);
    }
    return true;
  }

  function validateInputs() {
    const destinationEl = document.getElementById("destinationSelect");
    const guestsEl = document.getElementById("guestsSelect");
    const checkInEl = document.getElementById("checkInDate");
    const checkOutEl = document.getElementById("checkOutDate");
    const roomTierEl = document.getElementById("roomTierSelect");
    const mealPlanEl = document.getElementById("mealPlanSelect");

    const destinationErr = document.getElementById("destinationError");
    const guestsErr = document.getElementById("guestsError");
    const checkInErr = document.getElementById("checkInError");
    const checkOutErr = document.getElementById("checkOutError");
    const roomTierErr = document.getElementById("roomTierError");
    const mealPlanErr = document.getElementById("mealPlanError");

    let isValid = true;
    const errors = [];

    const destination = destinationEl ? destinationEl.value : "";
    if (!DESTINATION_RATES[destination]) {
      setFieldError(destinationEl, destinationErr, "Please select a valid destination in Pakistan.");
      errors.push("Select a valid destination.");
      isValid = false;
    } else {
      setFieldError(destinationEl, destinationErr, "");
    }

    const guests = guestsEl ? Number(guestsEl.value) : 0;
    if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
      setFieldError(guestsEl, guestsErr, "Please select between 1 and 6 guests.");
      errors.push("Choose between 1 and 6 guests.");
      isValid = false;
    } else {
      setFieldError(guestsEl, guestsErr, "");
    }

    const today = getTodayLocal();
    const checkInDate = parseLocalDate(checkInEl ? checkInEl.value : "");
    const checkOutDate = parseLocalDate(checkOutEl ? checkOutEl.value : "");

    if (!checkInDate) {
      setFieldError(checkInEl, checkInErr, "Please choose a valid check-in date.");
      errors.push("Enter a valid check-in date.");
      isValid = false;
    } else if (checkInDate < today) {
      setFieldError(checkInEl, checkInErr, "Check-in date cannot be in the past.");
      errors.push("Check-in date cannot be in the past.");
      isValid = false;
    } else {
      setFieldError(checkInEl, checkInErr, "");
    }

    if (!checkOutDate) {
      setFieldError(checkOutEl, checkOutErr, "Please choose a valid check-out date.");
      errors.push("Enter a valid check-out date.");
      isValid = false;
    } else if (checkInDate && checkOutDate <= checkInDate) {
      setFieldError(checkOutEl, checkOutErr, "Check-out date must be strictly after the check-in date.");
      errors.push("Check-out date must be after check-in.");
      isValid = false;
    } else {
      setFieldError(checkOutEl, checkOutErr, "");
    }

    const roomTierKey = roomTierEl ? roomTierEl.value : "";
    if (!ROOM_TIERS[roomTierKey]) {
      setFieldError(roomTierEl, roomTierErr, "Please select a room tier.");
      errors.push("Select a room tier.");
      isValid = false;
    } else {
      setFieldError(roomTierEl, roomTierErr, "");
    }

    const mealPlanKey = mealPlanEl ? mealPlanEl.value : "";
    if (!MEAL_PLANS[mealPlanKey]) {
      setFieldError(mealPlanEl, mealPlanErr, "Please select a meal plan.");
      errors.push("Select a meal plan.");
      isValid = false;
    } else {
      setFieldError(mealPlanEl, mealPlanErr, "");
    }

    if (!isValid) {
      return { isValid: false, errors: errors };
    }

    const nights = Math.round((checkOutDate - checkInDate) / MS_PER_DAY);
    return {
      isValid: true,
      data: {
        destination: destination,
        baseRatePerNight: DESTINATION_RATES[destination],
        guests: guests,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate,
        nights: nights,
        roomTier: ROOM_TIERS[roomTierKey],
        mealPlan: MEAL_PLANS[mealPlanKey]
      }
    };
  }

  function calculateAndRender(shouldScroll) {
    const validationBanner = document.getElementById("formValidationBanner");
    const breakdownCard = document.getElementById("costBreakdownCard");
    const result = validateInputs();

    if (!result.isValid) {
      if (breakdownCard) breakdownCard.classList.add("d-none");
      if (validationBanner) {
        validationBanner.textContent = "Please fix the highlighted fields before calculating: " + result.errors.join(" ");
        validationBanner.classList.remove("d-none");
      }
      return;
    }

    if (validationBanner) {
      validationBanner.classList.add("d-none");
      validationBanner.textContent = "";
    }

    const stay = result.data;
    const nights = stay.nights;
    const nightsLabel = nights === 1 ? "1 Night" : nights + " Nights";

    const nightlyRoomRate = stay.baseRatePerNight + stay.roomTier.surchargePerNight;
    const roomCharges = nightlyRoomRate * nights;

    const extraGuests = Math.max(0, stay.guests - 2);
    const extraGuestCharges = extraGuests * EXTRA_GUEST_RATE_PER_NIGHT * nights;
    const mealCharges = stay.mealPlan.perGuestPerNight * stay.guests * nights;
    const totalAddOns = extraGuestCharges + mealCharges;

    const subtotal = roomCharges + totalAddOns;
    const discountPercent = activePromo ? activePromo.percent : 0;
    const promoDiscountAmount = Math.round((subtotal * discountPercent) / 100);
    const finalTotal = subtotal - promoDiscountAmount;

    const nightsBadgeEl = document.getElementById("breakdownNightsBadge");
    const summaryEl = document.getElementById("breakdownStaySummary");
    const datesSubEl = document.getElementById("breakdownDatesSub");
    const nightsValEl = document.getElementById("breakdownNightsValue");
    const roomSubEl = document.getElementById("breakdownRoomSub");
    const roomAmountEl = document.getElementById("breakdownRoomAmount");
    const addonsSubEl = document.getElementById("breakdownAddonsSub");
    const addonsAmountEl = document.getElementById("breakdownAddonsAmount");
    const subtotalAmountEl = document.getElementById("breakdownSubtotalAmount");
    const promoSubEl = document.getElementById("breakdownPromoSub");
    const promoAmountEl = document.getElementById("breakdownPromoAmount");
    const finalTotalEl = document.getElementById("breakdownFinalTotal");

    if (nightsBadgeEl) nightsBadgeEl.textContent = nightsLabel;
    if (summaryEl) {
      summaryEl.textContent =
        stay.destination +
        " \u2022 " +
        stay.roomTier.label +
        " \u2022 " +
        stay.guests +
        (stay.guests === 1 ? " Guest" : " Guests") +
        " \u2022 " +
        stay.mealPlan.label;
    }
    if (datesSubEl) {
      datesSubEl.textContent = formatReadableDate(stay.checkInDate) + " to " + formatReadableDate(stay.checkOutDate);
    }
    if (nightsValEl) nightsValEl.textContent = nightsLabel;

    if (roomSubEl) {
      roomSubEl.textContent =
        formatPKR(stay.baseRatePerNight) +
        " base" +
        (stay.roomTier.surchargePerNight > 0 ? " + " + formatPKR(stay.roomTier.surchargePerNight) + " tier" : "") +
        " \u00D7 " +
        nightsLabel;
    }
    if (roomAmountEl) roomAmountEl.textContent = formatPKR(roomCharges);

    if (addonsSubEl) {
      const addonParts = [];
      if (extraGuests > 0) {
        addonParts.push(
          extraGuests +
            (extraGuests === 1 ? " extra guest" : " extra guests") +
            " (" +
            formatPKR(extraGuestCharges) +
            ")"
        );
      } else {
        addonParts.push("No extra guest surcharge");
      }

      if (mealCharges > 0) {
        addonParts.push(stay.mealPlan.label + " (" + formatPKR(mealCharges) + ")");
      } else {
        addonParts.push("Room Only (PKR 0)");
      }
      addonsSubEl.textContent = addonParts.join(" \u2022 ");
    }
    if (addonsAmountEl) addonsAmountEl.textContent = formatPKR(totalAddOns);

    if (subtotalAmountEl) subtotalAmountEl.textContent = formatPKR(subtotal);

    if (promoSubEl && promoAmountEl) {
      if (activePromo && promoDiscountAmount > 0) {
        promoSubEl.textContent = activePromo.code + " (" + activePromo.percent + "% off applied)";
        promoAmountEl.textContent = "- " + formatPKR(promoDiscountAmount);
      } else {
        promoSubEl.textContent = "No promo code applied";
        promoAmountEl.textContent = formatPKR(0);
      }
    }

    if (finalTotalEl) finalTotalEl.textContent = formatPKR(finalTotal);

    const bookNowBtn = document.getElementById("calculatorBookNowBtn");
    if (bookNowBtn) {
      const mappedSuite = DESTINATION_SUITE_MAP[stay.destination] || "islamabad-margalla-weekend";
      const checkInStr = toInputDateString(stay.checkInDate);
      const checkOutStr = toInputDateString(stay.checkOutDate);
      const params = new URLSearchParams({
        suite: mappedSuite,
        checkin: checkInStr,
        checkout: checkOutStr,
        guests: String(stay.guests)
      });
      bookNowBtn.href = "booking.html?" + params.toString();
      bookNowBtn.onclick = function () {
        try {
          localStorage.setItem("zahaaSelectedSuite", mappedSuite);
          localStorage.setItem(
            "zahaaBookingDraft",
            JSON.stringify({
              suite: mappedSuite,
              checkIn: checkInStr,
              checkOut: checkOutStr,
              guests: stay.guests
            })
          );
        } catch (error) {
          // Ignore storage access errors
        }
      };
    }

    if (breakdownCard) {
      breakdownCard.classList.remove("d-none");
      if (shouldScroll) {
        breakdownCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function initializeDefaults() {
    const checkInEl = document.getElementById("checkInDate");
    const checkOutEl = document.getElementById("checkOutDate");
    const today = getTodayLocal();
    const defaultCheckOut = new Date(today.getTime() + 2 * MS_PER_DAY);
    const minCheckOut = new Date(today.getTime() + MS_PER_DAY);

    const todayStr = toInputDateString(today);
    const defaultCheckOutStr = toInputDateString(defaultCheckOut);
    const minCheckOutStr = toInputDateString(minCheckOut);

    if (checkInEl) {
      checkInEl.min = todayStr;
      checkInEl.value = todayStr;
    }

    if (checkOutEl) {
      checkOutEl.min = minCheckOutStr;
      checkOutEl.value = defaultCheckOutStr;
    }

    // Automatically check localStorage for any promo code claimed on packages.html
    const claimedCodes = getClaimedPromoCodes();
    if (claimedCodes.length > 0) {
      applyPromoCode(claimedCodes[0], true);
    } else {
      updateClaimedChipsUI([]);
    }
  }

  function bindEvents() {
    const form = document.getElementById("budgetCalculatorForm");
    const applyPromoBtn = document.getElementById("applyPromoBtn");
    const promoInput = document.getElementById("promoCodeInput");
    const checkInEl = document.getElementById("checkInDate");
    const checkOutEl = document.getElementById("checkOutDate");

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        calculateAndRender(true);
      });
    }

    if (applyPromoBtn) {
      applyPromoBtn.addEventListener("click", function () {
        applyPromoCode(undefined, false);
      });
    }

    if (promoInput) {
      promoInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          applyPromoCode(undefined, false);
        }
      });
    }

    if (checkInEl && checkOutEl) {
      checkInEl.addEventListener("change", function () {
        const parsedCheckIn = parseLocalDate(checkInEl.value);
        if (parsedCheckIn) {
          const nextDay = new Date(parsedCheckIn.getTime() + MS_PER_DAY);
          checkOutEl.min = toInputDateString(nextDay);
        }
        const breakdownCard = document.getElementById("costBreakdownCard");
        if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
          calculateAndRender(false);
        } else {
          validateInputs();
        }
      });

      checkOutEl.addEventListener("change", function () {
        const breakdownCard = document.getElementById("costBreakdownCard");
        if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
          calculateAndRender(false);
        } else {
          validateInputs();
        }
      });
    }

    ["destinationSelect", "guestsSelect", "roomTierSelect", "mealPlanSelect"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", function () {
          const breakdownCard = document.getElementById("costBreakdownCard");
          if (breakdownCard && !breakdownCard.classList.contains("d-none")) {
            calculateAndRender(false);
          } else {
            validateInputs();
          }
        });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initializeDefaults();
    bindEvents();
    calculateAndRender(false);
  });
})();
