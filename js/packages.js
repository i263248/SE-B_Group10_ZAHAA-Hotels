/**
 * ZAHAA Hotels — Deals & Packages Interactivity
 * Handles dynamic deal rendering, category filtering, live countdown timer,
 * featured weekend carousel controls, and promo code modal + localStorage state.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "zahaaClaimedDeals";
  const LAST_CODE_KEY = "zahaaLastClaimedCode";

  // 6 realistic Pakistani hotel deal objects
  const hotelDeals = [
    {
      id: "islamabad-margalla-weekend",
      title: "Margalla View Weekend Suite",
      city: "Islamabad",
      originalPrice: 45000,
      discountedPrice: 31500,
      discountPercent: 30,
      category: "weekend",
      categoryLabel: "Weekend Stays",
      promoCode: "ZAHAA30",
      description: "Two-night luxury king suite stay in F-6 with organic breakfast and late Sunday checkout.",
      image: "../images/weekend-suite.jpg",
      imageAlt: "Margalla View Weekend Suite at ZAHAA Hotels Islamabad"
    },
    {
      id: "murree-pine-family",
      title: "Pine Ridge Family Retreat",
      city: "Murree",
      originalPrice: 52000,
      discountedPrice: 39000,
      discountPercent: 25,
      category: "family",
      categoryLabel: "Family Packages",
      promoCode: "ZAHAA25",
      description: "Spacious twin-bed family suite overlooking pine valleys with complimentary kids' dining.",
      image: "../images/family-suite.jpg",
      imageAlt: "Pine Ridge Family Retreat suite at ZAHAA Hotels Murree"
    },
    {
      id: "lahore-heritage-weekend",
      title: "Gulberg Courtyard Weekend Stay",
      city: "Lahore",
      originalPrice: 38000,
      discountedPrice: 28500,
      discountPercent: 25,
      category: "weekend",
      categoryLabel: "Weekend Stays",
      promoCode: "LAHORE25",
      description: "Boutique weekend escape in central Gulberg featuring afternoon high tea and airport transfer.",
      image: "../images/weekend-suite.jpg",
      imageAlt: "Gulberg Courtyard Weekend Stay room at ZAHAA Hotels Lahore"
    },
    {
      id: "hunza-karimabad-honeymoon",
      title: "Karimabad Golden Hour Villa",
      city: "Hunza",
      originalPrice: 68000,
      discountedPrice: 54400,
      discountPercent: 20,
      category: "honeymoon",
      categoryLabel: "Honeymoon",
      promoCode: "HUNZA20",
      description: "Private mountain-terrace honeymoon villa with candlelit dinner and rose-petal styling.",
      image: "../images/honeymoon-suite.jpg",
      imageAlt: "Karimabad Golden Hour Villa honeymoon suite in Hunza"
    },
    {
      id: "swat-malam-family",
      title: "Malam Jabba Valley Family Chalet",
      city: "Swat",
      originalPrice: 48000,
      discountedPrice: 36000,
      discountPercent: 25,
      category: "family",
      categoryLabel: "Family Packages",
      promoCode: "SWAT25",
      description: "Interconnected hillside family suite with guided valley walks and complimentary bonfire tea.",
      image: "../images/family-suite.jpg",
      imageAlt: "Malam Jabba Valley Family Chalet in Swat"
    },
    {
      id: "naran-kunhar-honeymoon",
      title: "Kunhar Riverside Honeymoon Escape",
      city: "Naran",
      originalPrice: 56000,
      discountedPrice: 42000,
      discountPercent: 25,
      category: "honeymoon",
      categoryLabel: "Honeymoon",
      promoCode: "NARAN25",
      description: "Serene riverside canopy suite with private breakfast balcony and couple wellness ritual.",
      image: "../images/honeymoon-suite.jpg",
      imageAlt: "Kunhar Riverside Honeymoon Escape suite in Naran"
    }
  ];

  let activeFilter = "all";
  let currentModalDeal = null;

  function formatPKR(amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
  }

  function getClaimedDeals() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveClaimedDeal(deal) {
    try {
      const claimed = getClaimedDeals();
      if (!claimed.includes(deal.promoCode)) {
        claimed.push(deal.promoCode);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(claimed));
      }
      localStorage.setItem(LAST_CODE_KEY, deal.promoCode);
      localStorage.setItem("zahaaSelectedSuite", deal.id);
    } catch (error) {
      // Gracefully ignore storage errors if blocked by browser privacy settings
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderDeals(filterCategory) {
    const dealsGrid = document.getElementById("deals-grid");
    if (!dealsGrid) return;

    const filteredDeals =
      filterCategory === "all"
        ? hotelDeals
        : hotelDeals.filter(function (deal) {
            return deal.category === filterCategory;
          });

    if (filteredDeals.length === 0) {
      dealsGrid.innerHTML =
        '<div class="col-12">' +
        '<div class="deals-empty-state" role="status">' +
        '<h3 class="h5 mb-2">No deals available in this category</h3>' +
        '<p class="mb-0">Please check back soon or select <strong>All Deals</strong> to view our active stays across Pakistan.</p>' +
        "</div>" +
        "</div>";
      return;
    }

    const claimedCodes = getClaimedDeals();

    dealsGrid.innerHTML = filteredDeals
      .map(function (deal) {
        const isClaimed = claimedCodes.includes(deal.promoCode);
        const claimedBadge = isClaimed
          ? '<span class="deal-claimed-pill">Claimed &bull; ' + escapeHtml(deal.promoCode) + "</span>"
          : "";
        const buttonLabel = isClaimed ? "View Code" : "Claim Deal";

        return (
          '<div class="col-12 col-md-6 col-lg-4">' +
          '<article class="deal-card d-flex flex-column">' +
          '<div class="deal-card-img-wrap">' +
          '<img src="' + escapeHtml(deal.image) + '" alt="' + escapeHtml(deal.imageAlt) + '" loading="lazy">' +
          '<span class="deal-discount-pill">' + escapeHtml(String(deal.discountPercent)) + "% OFF</span>" +
          claimedBadge +
          "</div>" +
          '<div class="deal-card-body">' +
          '<div class="deal-meta-row">' +
          '<span class="deal-city-label">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>' +
          '<circle cx="12" cy="10" r="3"></circle>' +
          "</svg>" +
          escapeHtml(deal.city) +
          "</span>" +
          '<span class="deal-category-tag">' + escapeHtml(deal.categoryLabel) + "</span>" +
          "</div>" +
          '<h3 class="deal-card-title">' + escapeHtml(deal.title) + "</h3>" +
          '<p class="deal-card-desc">' + escapeHtml(deal.description) + "</p>" +
          '<div class="deal-price-row">' +
          "<div>" +
          '<span class="deal-price-original">' + escapeHtml(formatPKR(deal.originalPrice)) + "</span>" +
          '<span class="deal-price-discounted">' +
          escapeHtml(formatPKR(deal.discountedPrice)) +
          ' <span class="deal-price-unit">/ night</span>' +
          "</span>" +
          "</div>" +
          '<button type="button" class="btn btn-zahaa-primary btn-sm claim-deal-btn" data-deal-id="' +
          escapeHtml(deal.id) +
          '">' +
          buttonLabel +
          "</button>" +
          "</div>" +
          "</div>" +
          "</article>" +
          "</div>"
        );
      })
      .join("");
  }

  function openClaimModal(dealId) {
    const deal = hotelDeals.find(function (item) {
      return item.id === dealId;
    });
    if (!deal) return;

    currentModalDeal = deal;
    saveClaimedDeal(deal);

    const modalTitle = document.getElementById("claimModalDealTitle");
    const modalCity = document.getElementById("claimModalDealMeta");
    const modalPromoCode = document.getElementById("claimModalPromoCode");
    const copyBtn = document.getElementById("copyPromoCodeBtn");
    const savedStatus = document.getElementById("claimSavedStatus");
    const bookNowBtn = document.getElementById("claimModalBookBtn");

    if (modalTitle) modalTitle.textContent = deal.title;
    if (modalCity) {
      modalCity.textContent =
        deal.city + " \u2022 Save " + deal.discountPercent + "% (" + formatPKR(deal.discountedPrice) + " / night)";
    }
    if (modalPromoCode) modalPromoCode.textContent = deal.promoCode;
    if (copyBtn) copyBtn.textContent = "Copy Code";
    if (savedStatus) {
      savedStatus.textContent = "Promo code " + deal.promoCode + " saved to your browser.";
    }
    if (bookNowBtn) {
      bookNowBtn.href = "booking.html?suite=" + encodeURIComponent(deal.id);
    }

    // Re-render cards so the Claimed badge updates immediately
    renderDeals(activeFilter);

    const modalEl = document.getElementById("claimDealModal");
    if (modalEl && window.bootstrap && window.bootstrap.Modal) {
      const modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
    }
  }

  function setupDealActions() {
    const dealsGrid = document.getElementById("deals-grid");
    if (dealsGrid) {
      dealsGrid.addEventListener("click", function (event) {
        const claimBtn = event.target.closest(".claim-deal-btn");
        if (!claimBtn) return;
        const dealId = claimBtn.getAttribute("data-deal-id");
        if (dealId) {
          openClaimModal(dealId);
        }
      });
    }

    const copyBtn = document.getElementById("copyPromoCodeBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!currentModalDeal) return;
        const code = currentModalDeal.promoCode;

        function markCopied() {
          copyBtn.textContent = "Copied!";
          setTimeout(function () {
            copyBtn.textContent = "Copy Code";
          }, 2000);
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(code)
            .then(markCopied)
            .catch(function () {
              fallbackCopy(code);
              markCopied();
            });
        } else {
          fallbackCopy(code);
          markCopied();
        }
      });
    }
  }

  function fallbackCopy(text) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
    } catch (error) {
      // Ignore if copy command is unsupported
    }
    document.body.removeChild(tempInput);
  }

  function setupFilterButtons() {
    const filterButtons = document.querySelectorAll(".btn-filter[data-filter]");
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selected = button.getAttribute("data-filter") || "all";
        activeFilter = selected;

        filterButtons.forEach(function (btn) {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        renderDeals(activeFilter);
      });
    });
  }

  function setupCountdownTimer() {
    const hoursEl = document.getElementById("cd-hours");
    const minsEl = document.getElementById("cd-minutes");
    const secsEl = document.getElementById("cd-seconds");
    if (!hoursEl || !minsEl || !secsEl) return;

    // 14 hours, 38 minutes, 45 seconds live flash-deal countdown
    const initialSeconds = 14 * 3600 + 38 * 60 + 45;
    let remaining = initialSeconds;

    function pad(value) {
      return String(value).padStart(2, "0");
    }

    function tick() {
      if (remaining <= 0) {
        remaining = initialSeconds;
      }
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor((remaining % 3600) / 60);
      const seconds = remaining % 60;

      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(minutes);
      secsEl.textContent = pad(seconds);
      remaining -= 1;
    }

    tick();
    setInterval(tick, 1000);
  }

  function setupCarousel() {
    const carouselEl = document.getElementById("featuredDealsCarousel");
    if (!carouselEl || !window.bootstrap || !window.bootstrap.Carousel) return;

    window.bootstrap.Carousel.getOrCreateInstance(carouselEl, {
      interval: 6500,
      ride: "carousel",
      wrap: true
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderDeals(activeFilter);
    setupFilterButtons();
    setupDealActions();
    setupCountdownTimer();
    setupCarousel();
  });
})();
