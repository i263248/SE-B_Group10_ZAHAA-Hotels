/* ==========================================================================
   ZAHAA Hotels — Booking Page Logic (js/booking.js)
   Populates all 6 suites from js/packages.js, calculates nights, subtotal,
   10% tax, and total live on both "input" and "change" events, validates
   dates and guest details, saves to localStorage ("zahaaBooking"), and
   redirects to checkout.html.
   ========================================================================== */

(function () {
  "use strict";

  // All 6 exact suites and PKR nightly rates from js/packages.js
  const SUITES = [
    {
      id: "islamabad-margalla-weekend",
      name: "Margalla View Weekend Suite",
      city: "Islamabad",
      pricePerNight: 45000
    },
    {
      id: "murree-pine-family",
      name: "Pine Ridge Family Retreat",
      city: "Murree",
      pricePerNight: 52000
    },
    {
      id: "lahore-heritage-weekend",
      name: "Gulberg Courtyard Weekend Stay",
      city: "Lahore",
      pricePerNight: 38000
    },
    {
      id: "hunza-karimabad-honeymoon",
      name: "Karimabad Golden Hour Villa",
      city: "Hunza",
      pricePerNight: 68000
    },
    {
      id: "swat-malam-family",
      name: "Malam Jabba Valley Family Chalet",
      city: "Swat",
      pricePerNight: 48000
    },
    {
      id: "naran-kunhar-honeymoon",
      name: "Kunhar Riverside Honeymoon Escape",
      city: "Naran",
      pricePerNight: 56000
    }
  ];

  const BREAKFAST_PER_NIGHT = 2500;
  const AIRPORT_PICKUP_ONE_WAY = 4000;
  const TAX_RATE = 0.1; // 10% tax
  const BOOKING_STORAGE_KEY = "zahaaBooking";
  const SELECTED_SUITE_KEY = "zahaaSelectedSuite";
  const BOOKING_DRAFT_KEY = "zahaaBookingDraft";

  function formatPKR(amount) {
    return "PKR " + Math.round(Number(amount)).toLocaleString("en-PK");
  }

  /**
   * Parse a YYYY-MM-DD date string reliably in the local timezone.
   */
  function parseLocalDate(dateString) {
    if (!dateString || typeof dateString !== "string") return null;

    const parts = dateString.trim().split("-");
    if (parts.length !== 3) return null;

    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
      return null;
    }

    const parsedDate = new Date(year, month - 1, day);
    if (
      parsedDate.getFullYear() !== year ||
      parsedDate.getMonth() !== month - 1 ||
      parsedDate.getDate() !== day
    ) {
      return null;
    }

    return parsedDate;
  }

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function formatDateYMD(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function getTodayYMD() {
    return formatDateYMD(getTodayLocal());
  }

  function getNextDayYMD(dateObj) {
    const next = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate() + 1);
    return formatDateYMD(next);
  }

  /**
   * Resolve a suite ID, suite name, or city name to a valid SUITES entry ID.
   */
  function resolveSuiteId(rawValue) {
    if (!rawValue || typeof rawValue !== "string") return null;
    const normalized = rawValue.trim().toLowerCase();
    if (!normalized) return null;

    const byId = SUITES.find(function (s) {
      return s.id.toLowerCase() === normalized;
    });
    if (byId) return byId.id;

    const byName = SUITES.find(function (s) {
      return s.name.toLowerCase() === normalized;
    });
    if (byName) return byName.id;

    const byCity = SUITES.find(function (s) {
      return s.city.toLowerCase() === normalized;
    });
    if (byCity) return byCity.id;

    const byPartial = SUITES.find(function (s) {
      return (
        s.name.toLowerCase().indexOf(normalized) !== -1 ||
        normalized.indexOf(s.city.toLowerCase()) !== -1
      );
    });
    return byPartial ? byPartial.id : null;
  }

  /**
   * Populate the suite selector dropdown with all 6 exact suites & PKR rates.
   */
  function populateSuiteDropdown() {
    const selectEl = document.getElementById("roomTypeSelect");
    if (!selectEl) return;

    const previousValue = selectEl.value;
    selectEl.innerHTML = "";

    SUITES.forEach(function (suite) {
      const option = document.createElement("option");
      option.value = suite.id;
      option.setAttribute("data-city", suite.city);
      option.setAttribute("data-rate", String(suite.pricePerNight));
      option.textContent =
        suite.name + " (" + suite.city + ") — " + formatPKR(suite.pricePerNight) + " / night";
      selectEl.appendChild(option);
    });

    const params = new URLSearchParams(window.location.search);
    let storedSuite = null;
    let lastDest = null;
    try {
      storedSuite = localStorage.getItem(SELECTED_SUITE_KEY);
      lastDest = localStorage.getItem("zahaa_last_dest");
    } catch (error) {
      // Ignore storage access errors
    }

    const candidates = [
      params.get("suite"),
      params.get("package"),
      storedSuite,
      params.get("city"),
      lastDest,
      previousValue
    ];

    for (let i = 0; i < candidates.length; i += 1) {
      const matchedId = resolveSuiteId(candidates[i]);
      if (matchedId) {
        selectEl.value = matchedId;
        break;
      }
    }
  }

  function getSelectedSuite() {
    const selectEl = document.getElementById("roomTypeSelect");
    const selectedId = selectEl ? selectEl.value : SUITES[0].id;
    return (
      SUITES.find(function (suite) {
        return suite.id === selectedId;
      }) || SUITES[0]
    );
  }

  function updateSelectedSuiteMeta() {
    const suite = getSelectedSuite();
    const cityEl = document.getElementById("selectedSuiteCity");
    const rateEl = document.getElementById("selectedSuiteRate");

    if (cityEl) cityEl.textContent = suite.city;
    if (rateEl) rateEl.textContent = formatPKR(suite.pricePerNight) + " / night";
  }

  function updateCheckOutMinDate() {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    if (!checkInInput || !checkOutInput) return;

    const today = getTodayLocal();
    const checkInDate = parseLocalDate(checkInInput.value);
    const baseDate = checkInDate && checkInDate >= today ? checkInDate : today;
    const minCheckOutStr = getNextDayYMD(baseDate);

    checkOutInput.min = minCheckOutStr;

    if (checkOutInput.value) {
      const checkOutDate = parseLocalDate(checkOutInput.value);
      const minCheckOutDate = parseLocalDate(minCheckOutStr);
      if (!checkOutDate || (minCheckOutDate && checkOutDate < minCheckOutDate)) {
        checkOutInput.value = minCheckOutStr;
      }
    }
  }

  function setMinDates() {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    if (!checkInInput || !checkOutInput) return;

    const todayStr = getTodayYMD();
    checkInInput.min = todayStr;
    updateCheckOutMinDate();
  }

  function prefillDraftFromQueryOrStorage() {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    const guestsSelect = document.getElementById("guestsSelect");
    if (!checkInInput || !checkOutInput) return;

    const params = new URLSearchParams(window.location.search);
    let draft = null;
    try {
      const rawDraft = localStorage.getItem(BOOKING_DRAFT_KEY);
      if (rawDraft) draft = JSON.parse(rawDraft);
      if (!draft) {
        const rawSearch = localStorage.getItem("zahaa_last_search");
        if (rawSearch) draft = JSON.parse(rawSearch);
      }
    } catch (error) {
      draft = null;
    }

    const today = getTodayLocal();
    const candidateCheckIn = params.get("checkin") || (draft && draft.checkIn) || (draft && draft.checkin) || "";
    const candidateCheckOut = params.get("checkout") || (draft && draft.checkOut) || (draft && draft.checkout) || "";
    const candidateGuests = params.get("guests") || (draft && draft.guests) || "";

    const parsedIn = parseLocalDate(candidateCheckIn);
    if (parsedIn && parsedIn >= today) {
      checkInInput.value = formatDateYMD(parsedIn);
    }

    updateCheckOutMinDate();

    const parsedOut = parseLocalDate(candidateCheckOut);
    const minOut = parseLocalDate(checkOutInput.min);
    if (parsedOut && minOut && parsedOut >= minOut) {
      checkOutInput.value = formatDateYMD(parsedOut);
    }

    if (guestsSelect && candidateGuests) {
      const guestsNum = Number(candidateGuests);
      if (Number.isInteger(guestsNum) && guestsNum >= 1 && guestsNum <= 6) {
        guestsSelect.value = String(guestsNum);
      }
    }
  }

  function calculateNights(checkInValue, checkOutValue) {
    const checkInDate = parseLocalDate(checkInValue);
    const checkOutDate = parseLocalDate(checkOutValue);
    if (!checkInDate || !checkOutDate) return 0;

    const checkInUTC = Date.UTC(
      checkInDate.getFullYear(),
      checkInDate.getMonth(),
      checkInDate.getDate()
    );
    const checkOutUTC = Date.UTC(
      checkOutDate.getFullYear(),
      checkOutDate.getMonth(),
      checkOutDate.getDate()
    );

    const msPerDay = 1000 * 60 * 60 * 24;
    const diffDays = (checkOutUTC - checkInUTC) / msPerDay;

    return diffDays > 0 ? diffDays : 0;
  }

  function calculateStayTotals() {
    const checkInValue = document.getElementById("checkInDate").value;
    const checkOutValue = document.getElementById("checkOutDate").value;
    const breakfastChecked = document.getElementById("breakfastToggle").checked;
    const pickupChecked = document.getElementById("airportPickupToggle").checked;

    const nights = calculateNights(checkInValue, checkOutValue);
    const selectedSuite = getSelectedSuite();

    if (nights === 0) {
      return {
        nights: 0,
        suite: selectedSuite,
        roomTotal: 0,
        breakfastTotal: 0,
        pickupTotal: 0,
        addonsTotal: 0,
        subtotal: 0,
        tax: 0,
        estimatedTotal: 0
      };
    }

    const roomTotal = nights * selectedSuite.pricePerNight;
    const breakfastTotal = breakfastChecked ? nights * BREAKFAST_PER_NIGHT : 0;
    const pickupTotal = pickupChecked ? AIRPORT_PICKUP_ONE_WAY : 0;
    const addonsTotal = breakfastTotal + pickupTotal;
    const subtotal = roomTotal + addonsTotal;
    const tax = Math.round(subtotal * TAX_RATE);
    const estimatedTotal = subtotal + tax;

    return {
      nights: nights,
      suite: selectedSuite,
      roomTotal: roomTotal,
      breakfastTotal: breakfastTotal,
      pickupTotal: pickupTotal,
      addonsTotal: addonsTotal,
      subtotal: subtotal,
      tax: tax,
      estimatedTotal: estimatedTotal
    };
  }

  /**
   * Update live nights, suite rent, add-ons, subtotal, 10% tax, and total.
   */
  function updateStaySummary() {
    updateSelectedSuiteMeta();

    const nightsEl = document.getElementById("summaryNights");
    const roomTotalEl = document.getElementById("summaryRoomTotal");
    const addonsTotalEl = document.getElementById("summaryAddonsTotal");
    const subtotalEl = document.getElementById("summarySubtotal");
    const taxEl = document.getElementById("summaryTax");
    const estimatedTotalEl = document.getElementById("summaryEstimatedTotal");

    if (!nightsEl || !roomTotalEl || !addonsTotalEl || !subtotalEl || !taxEl || !estimatedTotalEl) {
      return;
    }

    const totals = calculateStayTotals();

    if (totals.nights === 0) {
      nightsEl.textContent = "0 nights";
      roomTotalEl.textContent = formatPKR(0);
      addonsTotalEl.textContent = formatPKR(0);
      subtotalEl.textContent = formatPKR(0);
      taxEl.textContent = formatPKR(0);
      estimatedTotalEl.textContent = formatPKR(0);
      return;
    }

    nightsEl.textContent = totals.nights === 1 ? "1 night" : totals.nights + " nights";
    roomTotalEl.textContent = totals.suite.name + " · " + formatPKR(totals.roomTotal);
    addonsTotalEl.textContent = formatPKR(totals.addonsTotal);
    subtotalEl.textContent = formatPKR(totals.subtotal);
    taxEl.textContent = formatPKR(totals.tax);
    estimatedTotalEl.textContent = formatPKR(totals.estimatedTotal);
  }

  function showFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorEl) {
    if (!inputEl || !errorEl) return;
    inputEl.classList.remove("is-invalid");
    errorEl.textContent = "";
  }

  function validateDates() {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    const checkInError = document.getElementById("checkInError");
    const checkOutError = document.getElementById("checkOutError");

    clearFieldError(checkInInput, checkInError);
    clearFieldError(checkOutInput, checkOutError);

    let isValid = true;
    const today = getTodayLocal();
    const checkInDate = parseLocalDate(checkInInput.value);
    const checkOutDate = parseLocalDate(checkOutInput.value);

    if (!checkInDate) {
      showFieldError(checkInInput, checkInError, "Please select a Check-in Date.");
      isValid = false;
    } else if (checkInDate < today) {
      showFieldError(checkInInput, checkInError, "Check-in Date cannot be in the past.");
      isValid = false;
    }

    if (!checkOutDate) {
      showFieldError(checkOutInput, checkOutError, "Please select a Check-out Date.");
      isValid = false;
    } else if (checkInDate && calculateNights(checkInInput.value, checkOutInput.value) <= 0) {
      showFieldError(
        checkOutInput,
        checkOutError,
        "Check-out Date must be strictly after Check-in Date."
      );
      isValid = false;
    }

    return isValid;
  }

  function validateGuestDetails() {
    const nameInput = document.getElementById("guestName");
    const emailInput = document.getElementById("guestEmail");
    const phoneInput = document.getElementById("guestPhone");

    const nameErr = document.getElementById("guestNameError");
    const emailErr = document.getElementById("guestEmailError");
    const phoneErr = document.getElementById("guestPhoneError");

    clearFieldError(nameInput, nameErr);
    clearFieldError(emailInput, emailErr);
    clearFieldError(phoneInput, phoneErr);

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
      showFieldError(nameInput, nameErr, "Please enter the guest's full name.");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      showFieldError(emailInput, emailErr, "Please enter a valid email address.");
      isValid = false;
    }

    const phoneDigits = phoneInput.value.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      showFieldError(phoneInput, phoneErr, "Please enter a valid phone number (10–15 digits).");
      isValid = false;
    }

    return isValid;
  }

  function handleDateUpdate() {
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    const checkInError = document.getElementById("checkInError");
    const checkOutError = document.getElementById("checkOutError");

    updateCheckOutMinDate();

    if (parseLocalDate(checkInInput.value)) {
      clearFieldError(checkInInput, checkInError);
    }
    if (parseLocalDate(checkOutInput.value)) {
      clearFieldError(checkOutInput, checkOutError);
    }

    updateStaySummary();
  }

  function createBookingObject() {
    const totals = calculateStayTotals();

    return {
      checkIn: document.getElementById("checkInDate").value,
      checkOut: document.getElementById("checkOutDate").value,
      nights: totals.nights,
      guests: Number(document.getElementById("guestsSelect").value),
      roomTypeId: totals.suite.id,
      roomType: totals.suite.name,
      city: totals.suite.city,
      pricePerNight: totals.suite.pricePerNight,
      roomRentTotal: totals.roomTotal,
      breakfast: document.getElementById("breakfastToggle").checked,
      breakfastTotal: totals.breakfastTotal,
      airportPickup: document.getElementById("airportPickupToggle").checked,
      airportPickupTotal: totals.pickupTotal,
      addonsTotal: totals.addonsTotal,
      subtotalPKR: totals.subtotal,
      taxPKR: totals.tax,
      totalPKR: totals.estimatedTotal,
      guestName: document.getElementById("guestName").value.trim(),
      guestEmail: document.getElementById("guestEmail").value.trim(),
      guestPhone: document.getElementById("guestPhone").value.trim(),
      currency: "PKR"
    };
  }

  function handleBookingSubmit(event) {
    event.preventDefault();

    const datesValid = validateDates();
    const guestValid = validateGuestDetails();

    if (!datesValid || !guestValid) {
      const firstInvalid = document.querySelector("#bookingForm .is-invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const bookingData = createBookingObject();
    localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookingData));
    window.location.href = "checkout.html";
  }

  function initBookingPage() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    populateSuiteDropdown();
    setMinDates();
    prefillDraftFromQueryOrStorage();

    const suiteSelect = document.getElementById("roomTypeSelect");
    const checkInInput = document.getElementById("checkInDate");
    const checkOutInput = document.getElementById("checkOutDate");
    const guestsSelect = document.getElementById("guestsSelect");
    const breakfastToggle = document.getElementById("breakfastToggle");
    const airportPickupToggle = document.getElementById("airportPickupToggle");

    const guestNameInput = document.getElementById("guestName");
    const guestEmailInput = document.getElementById("guestEmail");
    const guestPhoneInput = document.getElementById("guestPhone");

    // Listen to both "input" and "change" events for immediate live updates
    ["input", "change"].forEach(function (evtName) {
      suiteSelect.addEventListener(evtName, function () {
        try {
          localStorage.setItem(SELECTED_SUITE_KEY, suiteSelect.value);
        } catch (error) {
          // Ignore storage access errors
        }
        updateStaySummary();
      });
      checkInInput.addEventListener(evtName, handleDateUpdate);
      checkOutInput.addEventListener(evtName, handleDateUpdate);
      guestsSelect.addEventListener(evtName, updateStaySummary);
      breakfastToggle.addEventListener(evtName, updateStaySummary);
      airportPickupToggle.addEventListener(evtName, updateStaySummary);
    });

    guestNameInput.addEventListener("input", function () {
      clearFieldError(guestNameInput, document.getElementById("guestNameError"));
    });
    guestEmailInput.addEventListener("input", function () {
      clearFieldError(guestEmailInput, document.getElementById("guestEmailError"));
    });
    guestPhoneInput.addEventListener("input", function () {
      clearFieldError(guestPhoneInput, document.getElementById("guestPhoneError"));
    });

    form.addEventListener("submit", handleBookingSubmit);

    updateStaySummary();
  }

  document.addEventListener("DOMContentLoaded", initBookingPage);
  window.addEventListener("pageshow", updateStaySummary);
})();
