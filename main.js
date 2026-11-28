 
/**
 * ZAHAA HOTELS — Core Shared Vanilla JavaScript
 * Owned by: Member 1 (Core & Home)
 *
 * SHARED BOOKING LOCALSTORAGE CONTRACT
 *
 * Storage Key: "zahaa_booking_draft"
 * Read:   window.ZAHAA.storage.getBookingDraft()
 * Write:  window.ZAHAA.storage.saveBookingDraft(patch)
 * Clear:  window.ZAHAA.storage.clearBookingDraft()
 */

(function (window, document) {
  "use strict";

  const BOOKING_STORAGE_KEY = "zahaa_booking_draft";
  const CONTACT_STORAGE_KEY = "zahaa_contact_messages";

  function toISODate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function addDays(isoDate, days) {
    const [year, month, day] = isoDate.split("-").map(Number);

    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + days);

    return toISODate(date);
  }

  function diffNights(checkIn, checkOut) {
    if (!checkIn || !checkOut) {
      return 0;
    }

    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return 0;
    }

    const msPerDay = 1000 * 60 * 60 * 24;
    const nights = Math.round((end - start) / msPerDay);

    return Number.isFinite(nights) && nights > 0 ? nights : 0;
  }

  function formatCurrency(amount, currency) {
    const code = currency || "PKR";

    if (typeof amount !== "number" || !Number.isFinite(amount)) {
      return code === "USD" ? "$0" : "PKR 0";
    }

    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: code,
      maximumFractionDigits: 0
    }).format(amount);
  }

  function getBookingDraft() {
    try {
      const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);

      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw);

      return parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? parsed
        : null;

    } catch (_err) {
      return null;
    }
  }

  function saveBookingDraft(patch) {
    const existing = getBookingDraft() || {
      city: "",
      checkIn: "",
      checkOut: "",
      nights: 0,
      guests: 2,
      roomType: "deluxe",
      suiteId: null,
      suiteName: null,
      nightlyRate: null,
      estimatedTotal: null,
      currency: "PKR",
      updatedAt: null
    };

    const merged = {
      ...existing,
      ...patch,
      currency: patch && patch.currency
        ? patch.currency
        : existing.currency || "PKR",
      updatedAt: new Date().toISOString()
    };

    const nights = diffNights(merged.checkIn, merged.checkOut);

    merged.nights = nights;

    if (
      typeof merged.nightlyRate === "number" &&
      Number.isFinite(merged.nightlyRate) &&
      nights > 0
    ) {
      merged.estimatedTotal = merged.nightlyRate * nights;
    } else {
      merged.estimatedTotal = null;
    }

    try {
      window.localStorage.setItem(
        BOOKING_STORAGE_KEY,
        JSON.stringify(merged)
      );

      return merged;

    } catch (_err) {
      showToast("Unable to save booking details.", "error");
      return null;
    }
  }

  function clearBookingDraft() {
    try {
      window.localStorage.removeItem(BOOKING_STORAGE_KEY);
    } catch (_err) {
      showToast("Unable to clear booking details.", "error");
    }
  }

  function showToast(message, type) {
    let container = document.getElementById("toastContainer");

    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");

      document.body.appendChild(container);
    }

    const toast = document.createElement("div");

    toast.className = `toast ${type ? `toast--${type}` : ""}`.trim();
    toast.textContent = message;

    container.appendChild(toast);

    window.setTimeout(() => {
      toast.remove();
    }, 3500);
  }

  function initHeaderAndDrawer() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("navDrawer");

    if (header) {
      const syncScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };

      syncScroll();

      window.addEventListener("scroll", syncScroll, {
        passive: true
      });
    }

    if (toggle && drawer) {
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        drawer.classList.toggle("is-open", open);
      };

      toggle.addEventListener("click", (event) => {
        event.stopPropagation();

        const isOpen = toggle.getAttribute("aria-expanded") === "true";

        setOpen(!isOpen);
      });

      drawer.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", () => {
          setOpen(false);
        });
      });

      document.addEventListener("click", (event) => {
        if (!drawer.contains(event.target) && event.target !== toggle) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          setOpen(false);
        }
      });
    }
  }

  window.ZAHAA = {
    BOOKING_STORAGE_KEY,
    CONTACT_STORAGE_KEY,

    dates: {
      toISODate,
      addDays,
      diffNights
    },

    storage: {
      getBookingDraft,
      saveBookingDraft,
      clearBookingDraft
    },

    ui: {
      showToast,
      formatCurrency
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndDrawer();
  });

})(window, document);
