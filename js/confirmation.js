/* ==========================================================================
   ZAHAA Hotels — Confirmation Page Logic (js/confirmation.js)
   Loads confirmed reservation from localStorage ("zahaaConfirmedBooking"),
   displays Booking Reference (ZH-XXXX), Guest Name, Suite Name, Destination,
   Check-in/Check-out dates, Total Paid in PKR, Paid badge, and wires the
   Print Receipt button.
   ========================================================================== */

(function () {
  "use strict";

  const CONFIRMED_STORAGE_KEY = "zahaaConfirmedBooking";
  const BOOKINGS_LIST_KEY = "zahaaBookingsList";

  function formatPKR(amount) {
    return "PKR " + Math.round(Number(amount || 0)).toLocaleString("en-PK");
  }

  function formatTimestamp(isoString) {
    if (!isoString) return "Confirmed";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Confirmed";
    return date.toLocaleString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function getFallbackConfirmation() {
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
      isPreview: true,
      bookingReference: "ZH-1042",
      paymentStatus: "Paid",
      confirmedAt: new Date().toISOString(),
      guest: {
        name: "Ayesha Khan",
        email: "ayesha.khan@example.com",
        phone: "+92 300 1234567"
      },
      stay: {
        checkIn: toYMD(checkIn),
        checkOut: toYMD(checkOut),
        nights: 2,
        guests: 2,
        roomType: "Margalla View Weekend Suite",
        city: "Islamabad",
        breakfast: false,
        airportPickup: false
      },
      payment: {
        maskedCard: "**** **** **** 4444",
        roomRentPKR: 90000,
        addonsPKR: 0,
        subtotalPKR: 90000,
        taxPKR: 9000,
        promoCode: null,
        discountRate: 0,
        discountPKR: 0,
        finalTotalPKR: 99000,
        currency: "PKR"
      }
    };
  }

  function loadConfirmedBooking() {
    try {
      const raw = localStorage.getItem(CONFIRMED_STORAGE_KEY);
      if (!raw) return getFallbackConfirmation();

      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.bookingReference || !parsed.stay || !parsed.payment) {
        return getFallbackConfirmation();
      }
      return parsed;
    } catch (error) {
      return getFallbackConfirmation();
    }
  }

  function renderConfirmation(data) {
    const previewNotice = document.getElementById("previewNotice");
    if (previewNotice) {
      previewNotice.classList.toggle("d-none", !data.isPreview);
    }

    const stay = data.stay || {};
    const guest = data.guest || {};
    const payment = data.payment || {};

    document.getElementById("confBookingRef").textContent = data.bookingReference || "ZH-1042";
    document.getElementById("paymentStatusBadge").textContent = data.paymentStatus || "Paid";
    document.getElementById("confTimestamp").textContent = formatTimestamp(data.confirmedAt);

    document.getElementById("confGuestName").textContent = guest.name || "Guest";
    const contactParts = [guest.email, guest.phone].filter(Boolean);
    document.getElementById("confGuestContact").textContent =
      contactParts.length > 0 ? contactParts.join(" · ") : "—";

    document.getElementById("confSuiteName").textContent = stay.roomType || "ZAHAA Suite";
    document.getElementById("confDestination").textContent = stay.city || "Pakistan";
    document.getElementById("confCheckIn").textContent = stay.checkIn || "—";
    document.getElementById("confCheckOut").textContent = stay.checkOut || "—";

    const nights = Number(stay.nights) || 0;
    const guests = Number(stay.guests) || 1;
    const nightLabel = nights === 1 ? "1 Night" : nights + " Nights";
    const guestLabel = guests === 1 ? "1 Guest" : guests + " Guests";
    document.getElementById("confStayMeta").textContent = nightLabel + " · " + guestLabel;

    document.getElementById("confMaskedCard").textContent =
      payment.maskedCard || "Card Payment";

    const roomRent = Number(payment.roomRentPKR ?? stay.roomRentTotal ?? 0);
    const addons = Number(payment.addonsPKR ?? stay.addonsTotal ?? 0);
    const subtotal = Number(payment.subtotalPKR ?? roomRent + addons);
    const tax = Number(payment.taxPKR ?? Math.round(subtotal * 0.1));
    const discount = Number(payment.discountPKR ?? 0);
    const finalTotal = Number(payment.finalTotalPKR ?? subtotal + tax - discount);

    document.getElementById("confRoomRent").textContent = formatPKR(roomRent);

    const addonLabels = [];
    if (stay.breakfast) addonLabels.push("Breakfast");
    if (stay.airportPickup) addonLabels.push("Airport Pickup");
    document.getElementById("confAddons").textContent =
      addonLabels.length > 0
        ? formatPKR(addons) + " (" + addonLabels.join(", ") + ")"
        : formatPKR(addons);

    document.getElementById("confSubtotal").textContent = formatPKR(subtotal);
    document.getElementById("confTax").textContent = formatPKR(tax);

    const discountRow = document.getElementById("confDiscountRow");
    const discountLabel = document.getElementById("confDiscountLabel");
    const discountVal = document.getElementById("confDiscount");

    if (discount > 0 && payment.promoCode) {
      const pct = Math.round((Number(payment.discountRate) || 0) * 100);
      discountRow.classList.remove("d-none");
      discountLabel.textContent =
        "Promo Discount (" + payment.promoCode + (pct > 0 ? " · " + pct + "% off" : "") + ")";
      discountVal.textContent = "-" + formatPKR(discount);
    } else {
      discountRow.classList.add("d-none");
    }

    document.getElementById("confTotalPaid").textContent = formatPKR(finalTotal);
  }

  function syncBookingToDashboardList(data) {
    if (!data || data.isPreview || data.savedToList || !data.bookingReference) {
      return;
    }

    try {
      const existingRaw = localStorage.getItem(BOOKINGS_LIST_KEY);
      const parsedList = existingRaw ? JSON.parse(existingRaw) : [];
      const bookingsList = Array.isArray(parsedList) ? parsedList : [];
      const alreadySaved = bookingsList.some(function (item) {
        return item && item.bookingReference === data.bookingReference;
      });

      if (!alreadySaved) {
        const stay = data.stay || {};
        const guest = data.guest || {};
        const payment = data.payment || {};
        const roomRent = Number(payment.roomRentPKR ?? stay.roomRentTotal ?? 0);
        const addons = Number(payment.addonsPKR ?? stay.addonsTotal ?? 0);
        const subtotal = Number(payment.subtotalPKR ?? roomRent + addons);
        const tax = Number(payment.taxPKR ?? Math.round(subtotal * 0.1));
        const discount = Number(payment.discountPKR ?? 0);
        const finalTotal = Number(payment.finalTotalPKR ?? subtotal + tax - discount);

        bookingsList.unshift({
          bookingReference: data.bookingReference,
          suite: stay.roomType || "ZAHAA Suite",
          city: stay.city || "Pakistan",
          checkIn: stay.checkIn || "",
          checkOut: stay.checkOut || "",
          nights: Number(stay.nights) || 0,
          guests: Number(stay.guests) || 1,
          totalPaidPKR: finalTotal,
          paymentStatus: data.paymentStatus || "Paid",
          confirmedAt: data.confirmedAt || new Date().toISOString(),
          guestName: guest.name || ""
        });
        localStorage.setItem(BOOKINGS_LIST_KEY, JSON.stringify(bookingsList));
      }

      data.savedToList = true;
      localStorage.setItem(CONFIRMED_STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      // Ignore storage errors if blocked
    }
  }

  function initConfirmationPage() {
    const confirmedData = loadConfirmedBooking();
    syncBookingToDashboardList(confirmedData);
    renderConfirmation(confirmedData);

    const printBtn = document.getElementById("printReceiptBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", initConfirmationPage);
})();
