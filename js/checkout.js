/* ==========================================================================
   ZAHAA Hotels — Checkout Page Logic (js/checkout.js)
   Loads saved booking from localStorage ("zahaaBooking"), supports all 6
   promo codes from js/packages.js, calculates 10% tax and discount,
   validates guest and payment card details, saves confirmed reservation to
   localStorage ("zahaaConfirmedBooking") with a ZH-XXXX reference, and
   redirects to confirmation.html.
   ========================================================================== */

(function () {
  "use strict";

  const BOOKING_STORAGE_KEY = "zahaaBooking";
  const CONFIRMED_STORAGE_KEY = "zahaaConfirmedBooking";
  const BOOKINGS_LIST_KEY = "zahaaBookingsList";
  const TAX_RATE = 0.1; // 10% tax

  // All 6 promo codes from js/packages.js mapped to discount rates
  const PROMO_CODES = {
    ZAHAA30: 0.30,
    ZAHAA25: 0.25,
    LAHORE25: 0.25,
    HUNZA20: 0.20,
    SWAT25: 0.25,
    NARAN25: 0.25
  };

  // Keys used by packages.js ("zahaaLastClaimedCode") or other team pages
  const DEALS_PROMO_KEYS = [
    "zahaaLastClaimedCode",
    "zahaaPromo",
    "zahaaDealsPromo",
    "selectedPromo",
    "promoCode"
  ];

  let currentBooking = null;
  let appliedPromoCode = "";
  let appliedDiscountRate = 0;

  function formatPKR(amount) {
    return "PKR " + Math.round(Number(amount)).toLocaleString("en-PK");
  }

  function getFallbackBooking() {
    const today = new Date();
    const checkIn = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    const checkOut = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3);

    function toYMD(dateObj) {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, "0");
      const d = String(dateObj.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + d;
    }

    return {
      checkIn: toYMD(checkIn),
      checkOut: toYMD(checkOut),
      nights: 2,
      guests: 2,
      roomTypeId: "islamabad-margalla-weekend",
      roomType: "Margalla View Weekend Suite",
      city: "Islamabad",
      pricePerNight: 45000,
      roomRentTotal: 90000,
      breakfast: false,
      breakfastTotal: 0,
      airportPickup: false,
      airportPickupTotal: 0,
      addonsTotal: 0,
      subtotalPKR: 90000,
      taxPKR: 9000,
      totalPKR: 99000,
      guestName: "",
      guestEmail: "",
      guestPhone: "",
      currency: "PKR"
    };
  }

  function loadSavedBooking() {
    try {
      const raw = localStorage.getItem(BOOKING_STORAGE_KEY);
      if (!raw) return getFallbackBooking();

      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.nights || !parsed.roomRentTotal) {
        return getFallbackBooking();
      }
      return parsed;
    } catch (error) {
      return getFallbackBooking();
    }
  }

  function prefillGuestDetails(booking) {
    const nameInput = document.getElementById("guestName");
    const emailInput = document.getElementById("guestEmail");
    const phoneInput = document.getElementById("guestPhone");

    if (nameInput && booking.guestName) nameInput.value = booking.guestName;
    if (emailInput && booking.guestEmail) emailInput.value = booking.guestEmail;
    if (phoneInput && booking.guestPhone) phoneInput.value = booking.guestPhone;
  }

  function renderStayDetails(booking) {
    const suiteEl = document.getElementById("summarySuiteName");
    const destinationEl = document.getElementById("summaryDestination");
    const datesEl = document.getElementById("summaryDates");
    const nightsGuestsEl = document.getElementById("summaryNightsGuests");

    if (suiteEl) suiteEl.textContent = booking.roomType || "ZAHAA Suite";
    if (destinationEl) destinationEl.textContent = booking.city || "Pakistan";
    if (datesEl) datesEl.textContent = booking.checkIn + " → " + booking.checkOut;
    if (nightsGuestsEl) {
      const nightWord = booking.nights === 1 ? "1 Night" : booking.nights + " Nights";
      const guestWord = booking.guests === 1 ? "1 Guest" : booking.guests + " Guests";
      nightsGuestsEl.textContent = nightWord + " · " + guestWord;
    }
  }

  function calculateCheckoutAmounts() {
    const roomRent = Number(currentBooking.roomRentTotal) || 0;
    const addons = Number(currentBooking.addonsTotal) || 0;
    const subtotal = roomRent + addons;
    const tax = Math.round(subtotal * TAX_RATE);
    const preDiscountTotal = subtotal + tax;
    const discount = Math.round(preDiscountTotal * appliedDiscountRate);
    const finalTotal = Math.max(0, preDiscountTotal - discount);

    return {
      roomRent: roomRent,
      addons: addons,
      subtotal: subtotal,
      tax: tax,
      discount: discount,
      finalTotal: finalTotal
    };
  }

  function renderFareSummary() {
    const amounts = calculateCheckoutAmounts();

    document.getElementById("fareRoomRent").textContent = formatPKR(amounts.roomRent);

    const addonLabels = [];
    if (currentBooking.breakfast) addonLabels.push("Breakfast");
    if (currentBooking.airportPickup) addonLabels.push("Airport Pickup");
    const addonsText =
      addonLabels.length > 0
        ? formatPKR(amounts.addons) + " (" + addonLabels.join(", ") + ")"
        : formatPKR(0);

    document.getElementById("fareAddons").textContent = addonsText;
    document.getElementById("fareSubtotal").textContent = formatPKR(amounts.subtotal);
    document.getElementById("fareTax").textContent = formatPKR(amounts.tax);

    const discountRow = document.getElementById("fareDiscountRow");
    const discountLabel = document.getElementById("fareDiscountLabel");
    const discountValue = document.getElementById("fareDiscount");

    if (appliedDiscountRate > 0) {
      const percentText = Math.round(appliedDiscountRate * 100) + "%";
      discountRow.classList.remove("d-none");
      discountLabel.textContent = "Promo (" + appliedPromoCode + " · " + percentText + " off)";
      discountValue.textContent = "-" + formatPKR(amounts.discount);
    } else {
      discountRow.classList.add("d-none");
      discountValue.textContent = "-PKR 0";
    }

    document.getElementById("fareFinalTotal").textContent = formatPKR(amounts.finalTotal);
  }

  function applyPromoCode(rawCode) {
    const inputEl = document.getElementById("promoCodeInput");
    const feedbackEl = document.getElementById("promoFeedback");
    const normalized = String(rawCode || "").trim().toUpperCase();

    feedbackEl.classList.remove("success", "error");

    if (!normalized) {
      appliedPromoCode = "";
      appliedDiscountRate = 0;
      feedbackEl.textContent = "Please enter a promo code.";
      feedbackEl.classList.add("error");
      renderFareSummary();
      return false;
    }

    if (Object.prototype.hasOwnProperty.call(PROMO_CODES, normalized)) {
      appliedPromoCode = normalized;
      appliedDiscountRate = PROMO_CODES[normalized];
      inputEl.value = normalized;
      const pct = Math.round(appliedDiscountRate * 100);
      feedbackEl.textContent = "Promo code " + normalized + " applied (" + pct + "% off)!";
      feedbackEl.classList.add("success");
      renderFareSummary();
      return true;
    }

    appliedPromoCode = "";
    appliedDiscountRate = 0;
    feedbackEl.textContent =
      "Invalid code. Valid codes: ZAHAA30, ZAHAA25, LAHORE25, HUNZA20, SWAT25, NARAN25.";
    feedbackEl.classList.add("error");
    renderFareSummary();
    return false;
  }

  function checkSavedDealsPromo() {
    for (let i = 0; i < DEALS_PROMO_KEYS.length; i += 1) {
      const saved = localStorage.getItem(DEALS_PROMO_KEYS[i]);
      if (saved && Object.prototype.hasOwnProperty.call(PROMO_CODES, saved.trim().toUpperCase())) {
        applyPromoCode(saved);
        return;
      }
    }
  }

  function formatCardNumberInput(inputEl) {
    const digitsOnly = inputEl.value.replace(/\D/g, "").slice(0, 16);
    const groups = digitsOnly.match(/.{1,4}/g);
    inputEl.value = groups ? groups.join(" ") : "";
  }

  function formatExpiryInput(inputEl) {
    const digitsOnly = inputEl.value.replace(/\D/g, "").slice(0, 4);
    if (digitsOnly.length >= 3) {
      inputEl.value = digitsOnly.slice(0, 2) + "/" + digitsOnly.slice(2);
    } else {
      inputEl.value = digitsOnly;
    }
  }

  function formatCvvInput(inputEl) {
    inputEl.value = inputEl.value.replace(/\D/g, "").slice(0, 3);
  }

  function isValidCardNumber(cardValue) {
    const digits = cardValue.replace(/\s+/g, "");
    return /^\d{16}$/.test(digits) && !/^(\d)\1{15}$/.test(digits);
  }

  function isValidExpiry(expiryValue) {
    const match = expiryValue.trim().match(/^(\d{2})\/(\d{2})$/);
    if (!match) return false;

    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return false;

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;

    return year > currentYear || (year === currentYear && month >= currentMonth);
  }

  function isValidCvv(cvvValue) {
    return /^\d{3}$/.test(cvvValue.trim());
  }

  function updateCardValidationBadge() {
    const badge = document.getElementById("cardValidationBadge");
    const cardVal = document.getElementById("cardNumber").value;
    const expiryVal = document.getElementById("cardExpiry").value;
    const cvvVal = document.getElementById("cardCvv").value;

    const hasAnyInput = Boolean(cardVal.trim() || expiryVal.trim() || cvvVal.trim());
    const allValid =
      isValidCardNumber(cardVal) && isValidExpiry(expiryVal) && isValidCvv(cvvVal);

    badge.classList.remove("valid", "invalid");

    if (!hasAnyInput) {
      badge.textContent = "Awaiting Card";
      return;
    }

    if (allValid) {
      badge.textContent = "Valid Card ✓";
      badge.classList.add("valid");
    } else {
      badge.textContent = "Incomplete / Invalid";
      badge.classList.add("invalid");
    }
  }

  function setFieldError(inputEl, errorEl, message) {
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  }

  function clearFieldError(inputEl, errorEl) {
    inputEl.classList.remove("is-invalid");
    errorEl.textContent = "";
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
      setFieldError(nameInput, nameErr, "Please enter the guest's full name.");
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      setFieldError(emailInput, emailErr, "Please enter a valid email address.");
      isValid = false;
    }

    const phoneDigits = phoneInput.value.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setFieldError(phoneInput, phoneErr, "Please enter a valid phone number (10–15 digits).");
      isValid = false;
    }

    return isValid;
  }

  function validateCardDetails() {
    const cardInput = document.getElementById("cardNumber");
    const expiryInput = document.getElementById("cardExpiry");
    const cvvInput = document.getElementById("cardCvv");

    const cardErr = document.getElementById("cardNumberError");
    const expiryErr = document.getElementById("cardExpiryError");
    const cvvErr = document.getElementById("cardCvvError");
    const errorAlert = document.getElementById("cardErrorAlert");

    clearFieldError(cardInput, cardErr);
    clearFieldError(expiryInput, expiryErr);
    clearFieldError(cvvInput, cvvErr);
    errorAlert.classList.add("d-none");

    const invalidInputs = [];

    if (!isValidCardNumber(cardInput.value)) {
      setFieldError(cardInput, cardErr, "Enter a valid 16-digit card number.");
      invalidInputs.push(cardInput);
    }

    if (!isValidExpiry(expiryInput.value)) {
      setFieldError(expiryInput, expiryErr, "Enter a valid future expiry (MM/YY).");
      invalidInputs.push(expiryInput);
    }

    if (!isValidCvv(cvvInput.value)) {
      setFieldError(cvvInput, cvvErr, "Enter a 3-digit CVV.");
      invalidInputs.push(cvvInput);
    }

    if (invalidInputs.length > 0) {
      errorAlert.classList.remove("d-none");
      updateCardValidationBadge();
      return { isValid: false, invalidInputs: invalidInputs };
    }

    updateCardValidationBadge();
    return { isValid: true, invalidInputs: [] };
  }

  function generateBookingReference() {
    const randomNumber = Math.floor(1000 + Math.random() * 9000);
    return "ZH-" + randomNumber;
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();

    const guestValid = validateGuestDetails();
    const cardResult = validateCardDetails();

    if (!guestValid || !cardResult.isValid) {
      return;
    }

    const amounts = calculateCheckoutAmounts();
    const bookingReference = generateBookingReference();
    const rawCardDigits = document.getElementById("cardNumber").value.replace(/\D/g, "");
    const maskedCard = "**** **** **** " + rawCardDigits.slice(-4);

    const confirmedBooking = {
      bookingReference: bookingReference,
      paymentStatus: "Paid",
      confirmedAt: new Date().toISOString(),
      savedToList: true,
      guest: {
        name: document.getElementById("guestName").value.trim(),
        email: document.getElementById("guestEmail").value.trim(),
        phone: document.getElementById("guestPhone").value.trim()
      },
      stay: currentBooking,
      payment: {
        maskedCard: maskedCard,
        cardExpiry: document.getElementById("cardExpiry").value.trim(),
        roomRentPKR: amounts.roomRent,
        addonsPKR: amounts.addons,
        subtotalPKR: amounts.subtotal,
        taxPKR: amounts.tax,
        promoCode: appliedPromoCode || null,
        discountRate: appliedDiscountRate,
        discountPKR: amounts.discount,
        finalTotalPKR: amounts.finalTotal,
        currency: "PKR"
      }
    };

    localStorage.setItem(CONFIRMED_STORAGE_KEY, JSON.stringify(confirmedBooking));

    try {
      const existingRaw = localStorage.getItem(BOOKINGS_LIST_KEY);
      const parsedList = existingRaw ? JSON.parse(existingRaw) : [];
      const bookingsList = Array.isArray(parsedList) ? parsedList : [];
      const alreadySaved = bookingsList.some(function (item) {
        return item && item.bookingReference === bookingReference;
      });
      if (!alreadySaved) {
        bookingsList.unshift({
          bookingReference: bookingReference,
          suite: currentBooking.roomType || "ZAHAA Suite",
          city: currentBooking.city || "Pakistan",
          checkIn: currentBooking.checkIn || "",
          checkOut: currentBooking.checkOut || "",
          nights: Number(currentBooking.nights) || 0,
          guests: Number(currentBooking.guests) || 1,
          totalPaidPKR: amounts.finalTotal,
          paymentStatus: "Paid",
          confirmedAt: confirmedBooking.confirmedAt,
          guestName: confirmedBooking.guest.name
        });
        localStorage.setItem(BOOKINGS_LIST_KEY, JSON.stringify(bookingsList));
      }
    } catch (error) {
      // Ignore storage write errors
    }

    const banner = document.getElementById("paymentSuccessBanner");
    banner.textContent =
      "Payment Successful! Booking Confirmed! — Payment Status: Paid (Ref: " +
      bookingReference +
      ")";
    banner.classList.remove("d-none");

    const submitBtn = document.getElementById("confirmPaymentBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Redirecting to Confirmation...";

    setTimeout(function () {
      window.location.href = "confirmation.html";
    }, 1000);
  }

  function handleRetryCard() {
    const cardResult = validateCardDetails();
    if (cardResult.invalidInputs.length > 0) {
      cardResult.invalidInputs[0].focus();
    }
  }

  function initCheckoutPage() {
    const form = document.getElementById("checkoutForm");
    if (!form) return;

    currentBooking = loadSavedBooking();
    prefillGuestDetails(currentBooking);
    renderStayDetails(currentBooking);
    renderFareSummary();
    checkSavedDealsPromo();
    updateCardValidationBadge();

    document.getElementById("applyPromoBtn").addEventListener("click", function () {
      applyPromoCode(document.getElementById("promoCodeInput").value);
    });

    document.getElementById("promoCodeInput").addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        applyPromoCode(this.value);
      }
    });

    const cardNumberEl = document.getElementById("cardNumber");
    const expiryEl = document.getElementById("cardExpiry");
    const cvvEl = document.getElementById("cardCvv");

    cardNumberEl.addEventListener("input", function () {
      formatCardNumberInput(cardNumberEl);
      clearFieldError(cardNumberEl, document.getElementById("cardNumberError"));
      updateCardValidationBadge();
    });

    expiryEl.addEventListener("input", function () {
      formatExpiryInput(expiryEl);
      clearFieldError(expiryEl, document.getElementById("cardExpiryError"));
      updateCardValidationBadge();
    });

    cvvEl.addEventListener("input", function () {
      formatCvvInput(cvvEl);
      clearFieldError(cvvEl, document.getElementById("cardCvvError"));
      updateCardValidationBadge();
    });

    document.getElementById("guestName").addEventListener("input", function () {
      clearFieldError(this, document.getElementById("guestNameError"));
    });
    document.getElementById("guestEmail").addEventListener("input", function () {
      clearFieldError(this, document.getElementById("guestEmailError"));
    });
    document.getElementById("guestPhone").addEventListener("input", function () {
      clearFieldError(this, document.getElementById("guestPhoneError"));
    });

    document.getElementById("retryCardBtn").addEventListener("click", handleRetryCard);

    form.addEventListener("submit", handleCheckoutSubmit);
  }

  document.addEventListener("DOMContentLoaded", initCheckoutPage);
})();
