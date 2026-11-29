/* ==========================================================================
   ZAHAA Hotels — Shared Vanilla JavaScript
   Handles navigation, hotel listing & filters, dynamic details, gallery
   lightbox, accordion panels, localStorage comparison, and contact form.
   ========================================================================== */

(function () {
  "use strict";

  const COMPARE_STORAGE_KEY = "zahaaCompareHotels";
  const MAX_COMPARE_HOTELS = 2;

  /* ------------------------------------------------------------------------
     Sample Demonstration Hotel Dataset
     ------------------------------------------------------------------------ */
  const HOTELS = [
    {
      id: "olive-courtyard-lahore",
      name: "The Olive Courtyard",
      city: "Lahore",
      location: "Gulberg Heritage District, Lahore",
      rating: 5,
      price: 38000,
      image: "images/hotel-lahore.jpg",
      gallery: [
        {
          src: "images/hotel-lahore.jpg",
          caption: "The Olive Courtyard — Heritage sandstone courtyard and reflecting pool"
        },
        {
          src: "images/room-deluxe.jpg",
          caption: "Deluxe Courtyard Room — Warm beige linens and natural daylight"
        },
        {
          src: "images/room-suite.jpg",
          caption: "Olive Heritage Suite — Private lounge with arched doorway"
        }
      ],
      shortSummary:
        "A serene courtyard sanctuary blending modern minimalist comfort with subtle Mughal-inspired arches in the heart of Gulberg.",
      description:
        "Tucked behind mature olive trees in Lahore's Gulberg district, The Olive Courtyard offers calm courtyard living just minutes from cultural landmarks and dining avenues. Designed with warm sandstone walls, shaded verandas, and tailored hospitality, every stay feels unhurried and restorative.",
      highlights: [
        "Shaded central olive courtyard",
        "Complimentary artisanal breakfast",
        "24/7 concierge & airport transfer",
        "Quiet library & tea lounge"
      ],
      rooms: [
        {
          title: "Deluxe Courtyard Room",
          price: "PKR 38,000 / night",
          details: "38 sqm · King bed · Courtyard view · Up to 2 guests · Rain shower & work desk"
        },
        {
          title: "Olive Heritage Suite",
          price: "PKR 54,000 / night",
          details: "62 sqm · King bed + separate parlor · Private terrace · Up to 3 guests"
        }
      ],
      facilities: [
        "High-Speed Wi-Fi",
        "Courtyard Dining",
        "Complimentary Breakfast",
        "Airport Chauffeur (On Request)",
        "24/7 Front Desk",
        "In-Room Espresso Bar",
        "Laundry & Pressing",
        "Secure Valet Parking"
      ]
    },
    {
      id: "margalla-view-islamabad",
      name: "Margalla View House",
      city: "Islamabad",
      location: "F-6 Foothills, Islamabad",
      rating: 4,
      price: 29500,
      image: "images/hotel-islamabad.jpg",
      gallery: [
        {
          src: "images/hotel-islamabad.jpg",
          caption: "Margalla View House — Minimalist residence beneath the Margalla Hills"
        },
        {
          src: "images/room-deluxe.jpg",
          caption: "Margalla Deluxe Room — Quiet retreat with garden light"
        },
        {
          src: "images/room-suite.jpg",
          caption: "Hillside Terrace Suite — Spacious seating and serene cream interiors"
        }
      ],
      shortSummary:
        "An intimate hillside residence framed by manicured gardens and crisp views of the green Margalla slopes.",
      description:
        "Located along a leafy avenue at the foot of the Margalla Hills, Margalla View House pairs clean contemporary lines with warm Pakistani hospitality. Guests wake to birdsong, fresh mountain air, and easy access to hiking trails and diplomatic enclaves.",
      highlights: [
        "Direct Margalla Hills views",
        "Walkable to Trail 3 & Trail 5",
        "Private landscaped garden",
        "Quiet business & study workspace"
      ],
      rooms: [
        {
          title: "Deluxe Garden Room",
          price: "PKR 29,500 / night",
          details: "34 sqm · Queen or King bed · Garden terrace · Up to 2 guests"
        },
        {
          title: "Hillside Executive Suite",
          price: "PKR 43,000 / night",
          details: "56 sqm · King bed · Mountain-facing balcony · Lounge seating for 4"
        }
      ],
      facilities: [
        "Complimentary Breakfast",
        "High-Speed Wi-Fi",
        "Garden Veranda",
        "Meeting & Study Room",
        "24/7 Concierge",
        "Fitness Corner",
        "Private Parking",
        "Evening Herbal Tea Service"
      ]
    },
    {
      id: "hunza-valley-lodge",
      name: "Hunza Valley Lodge",
      city: "Hunza",
      location: "Karimabad Ridge, Hunza",
      rating: 4,
      price: 24500,
      image: "images/hotel-hunza.jpg",
      gallery: [
        {
          src: "images/hotel-hunza.jpg",
          caption: "Hunza Valley Lodge — Stone and cedar lodge overlooking the Karakoram"
        },
        {
          src: "images/room-deluxe.jpg",
          caption: "Cedar Deluxe Room — Warm wool accents and crisp alpine views"
        },
        {
          src: "images/room-suite.jpg",
          caption: "Karakoram Panorama Suite — Fireside lounge with mountain vistas"
        }
      ],
      shortSummary:
        "Crafted from local stone and cedar wood, overlooking terraced apricot orchards and snow-dusted Karakoram peaks.",
      description:
        "Perched above Karimabad in the Hunza Valley, this tranquil lodge offers front-row panoramas of Rakaposhi and Ultar Sar. Built with natural stone, warm timber beams, and cozy textiles, it is designed for travelers seeking calm mountain stillness.",
      highlights: [
        "Panoramic Karakoram mountain views",
        "Locally sourced apricot & organic dining",
        "Warm cedar interiors & fireplace lounge",
        "Guided valley & fort excursions"
      ],
      rooms: [
        {
          title: "Deluxe Mountain Room",
          price: "PKR 24,500 / night",
          details: "32 sqm · King bed · Valley balcony · Heated floors · Up to 2 guests"
        },
        {
          title: "Karakoram Ridge Suite",
          price: "PKR 37,000 / night",
          details: "54 sqm · King bed · Fireplace sitting area · Wrap-around peak views"
        }
      ],
      facilities: [
        "Mountain-View Terrace",
        "Heated Rooms",
        "Local Breakfast Included",
        "Wi-Fi in Rooms & Lounge",
        "Bonfire Courtyard",
        "Tour & Trek Desk",
        "24/7 Hot Water & Backup Power",
        "Airport/Helipad Transfers"
      ]
    },
    {
      id: "seaview-residency-karachi",
      name: "Seaview Residency",
      city: "Karachi",
      location: "Clifton Coastline, Karachi",
      rating: 5,
      price: 44000,
      image: "images/hotel-karachi.jpg",
      gallery: [
        {
          src: "images/hotel-karachi.jpg",
          caption: "Seaview Residency — Sunlit limestone terrace overlooking the Arabian Sea"
        },
        {
          src: "images/room-deluxe.jpg",
          caption: "Coastal Deluxe Room — Airy linen textures and ocean breeze"
        },
        {
          src: "images/room-suite.jpg",
          caption: "Clifton Ocean Suite — Spacious living room and coastal sunset views"
        }
      ],
      shortSummary:
        "A refined coastal sanctuary in Clifton offering sunlit limestone terraces, ocean breezes, and calm minimalist suites.",
      description:
        "Overlooking the Clifton coast, Seaview Residency brings resort-like serenity to Karachi's bustling shoreline. Guests enjoy breezy ocean-facing terraces, understated cream and olive interiors, and attentive 24-hour service tailored for both leisure and business stays.",
      highlights: [
        "Ocean-facing sunset terrace",
        "Indoor temperature-controlled pool",
        "All-day coastal kitchen",
        "Soundproofed quiet coastal suites"
      ],
      rooms: [
        {
          title: "Deluxe Sea-Breeze Room",
          price: "PKR 44,000 / night",
          details: "40 sqm · King bed · Partial sea view · Espresso bar · Up to 2 guests"
        },
        {
          title: "Clifton Horizon Suite",
          price: "PKR 62,000 / night",
          details: "68 sqm · King bed · Full ocean terrace · Separate dining & living area"
        }
      ],
      facilities: [
        "High-Speed Wi-Fi",
        "Oceanfront Terrace",
        "Complimentary Breakfast",
        "Indoor Pool & Wellness",
        "24/7 Concierge",
        "Executive Lounge",
        "Airport Pickup Service",
        "Valet Parking"
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function isInsidePagesFolder() {
    return window.location.pathname.replace(/\\/g, "/").includes("/pages/");
  }

  function resolveAssetPath(relativePath) {
    return isInsidePagesFolder() ? "../" + relativePath : relativePath;
  }

  function resolvePagePath(pageName) {
    if (pageName === "index.html") {
      return isInsidePagesFolder() ? "../index.html" : "index.html";
    }
    return isInsidePagesFolder() ? pageName : "pages/" + pageName;
  }

  function formatPrice(amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
  }

  function renderStars(rating) {
    const filled = "★".repeat(rating);
    const empty = "☆".repeat(Math.max(0, 5 - rating));
    return filled + empty;
  }

  function getHotelById(id) {
    return HOTELS.find(function (hotel) {
      return hotel.id === id;
    });
  }

  /* ------------------------------------------------------------------------
     localStorage Compare Helpers
     ------------------------------------------------------------------------ */
  function getCompareList() {
    try {
      const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      // Keep only valid hotel IDs up to max limit
      return parsed.filter(function (id) {
        return Boolean(getHotelById(id));
      }).slice(0, MAX_COMPARE_HOTELS);
    } catch (error) {
      return [];
    }
  }

  function saveCompareList(ids) {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids));
    } catch (error) {
      // Ignore storage quota errors in restricted browsing modes
    }
    updateCompareBadges();
  }

  function updateCompareBadges() {
    const count = getCompareList().length;
    const badges = document.querySelectorAll("[data-compare-count]");
    badges.forEach(function (badge) {
      badge.textContent = String(count);
    });
  }

  function showToast(message) {
    let toast = document.getElementById("zahaaToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "zahaaToast";
      toast.className = "toast-message";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 3200);
  }

  function toggleCompareHotel(hotelId) {
    const hotel = getHotelById(hotelId);
    if (!hotel) return;

    const current = getCompareList();
    const existingIndex = current.indexOf(hotelId);

    if (existingIndex !== -1) {
      current.splice(existingIndex, 1);
      saveCompareList(current);
      showToast(hotel.name + " removed from comparison.");
      return { added: false, list: current };
    }

    if (current.length >= MAX_COMPARE_HOTELS) {
      showToast("Maximum 2 hotels can be compared at once. Remove one to add another.");
      return { added: false, limitReached: true, list: current };
    }

    current.push(hotelId);
    saveCompareList(current);
    showToast(hotel.name + " added to comparison (" + current.length + "/2).");
    return { added: true, list: current };
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Menu & More Dropdown
     ------------------------------------------------------------------------ */
  function closeAllDropdowns() {
    document.querySelectorAll(".zahaa-dropdown.open").forEach(function (dropdown) {
      dropdown.classList.remove("open");
      const toggle = dropdown.querySelector(".zahaa-dropdown-toggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  }

  function initDropdownMenus() {
    const dropdowns = document.querySelectorAll(".zahaa-dropdown");
    if (!dropdowns.length) return;

    dropdowns.forEach(function (dropdown) {
      const toggle = dropdown.querySelector(".zahaa-dropdown-toggle");
      if (!toggle) return;

      toggle.addEventListener("click", function (event) {
        event.stopPropagation();
        const willOpen = !dropdown.classList.contains("open");
        closeAllDropdowns();
        if (willOpen) {
          dropdown.classList.add("open");
          toggle.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", function (event) {
      dropdowns.forEach(function (dropdown) {
        if (!dropdown.contains(event.target)) {
          dropdown.classList.remove("open");
          const toggle = dropdown.querySelector(".zahaa-dropdown-toggle");
          if (toggle) toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeAllDropdowns();
      }
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("menuToggle");
    const navMenu = document.getElementById("mainNav");
    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen) {
        closeAllDropdowns();
      }
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        closeAllDropdowns();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Hotels Listing & Filters (pages/hotels.html)
     ------------------------------------------------------------------------ */
  function initHotelsPage() {
    const grid = document.getElementById("hotelsGrid");
    if (!grid) return;

    const searchInput = document.getElementById("searchInput");
    const maxPriceFilter = document.getElementById("maxPriceFilter");
    const minRatingFilter = document.getElementById("minRatingFilter");
    const resetBtn = document.getElementById("resetFiltersBtn");
    const resultsCount = document.getElementById("resultsCount");
    const compareBanner = document.getElementById("compareStatusBanner");

    // Pre-fill search if linked from footer destination (?city=Lahore)
    const params = new URLSearchParams(window.location.search);
    const initialCity = params.get("city");
    if (initialCity && searchInput) {
      searchInput.value = initialCity;
    }

    function updateCompareBanner() {
      if (!compareBanner) return;
      const compareIds = getCompareList();
      if (compareIds.length === 0) {
        compareBanner.innerHTML =
          'Select up to 2 hotels to compare side by side. <a href="compare.html">Go to Compare (0/2)</a>';
      } else {
        const names = compareIds
          .map(function (id) {
            const h = getHotelById(id);
            return h ? h.name : "";
          })
          .filter(Boolean)
          .join(" &amp; ");
        compareBanner.innerHTML =
          "<strong>Selected (" +
          compareIds.length +
          "/2):</strong> " +
          names +
          ' · <a href="compare.html">Compare Now</a>';
      }
    }

    function renderHotels() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const maxPrice = maxPriceFilter && maxPriceFilter.value ? Number(maxPriceFilter.value) : Infinity;
      const minRating = minRatingFilter && minRatingFilter.value ? Number(minRatingFilter.value) : 0;
      const compareIds = getCompareList();

      const filtered = HOTELS.filter(function (hotel) {
        const matchesQuery =
          !query ||
          hotel.name.toLowerCase().includes(query) ||
          hotel.city.toLowerCase().includes(query) ||
          hotel.location.toLowerCase().includes(query);
        const matchesPrice = hotel.price <= maxPrice;
        const matchesRating = hotel.rating >= minRating;
        return matchesQuery && matchesPrice && matchesRating;
      });

      if (resultsCount) {
        resultsCount.textContent =
          "Showing " + filtered.length + " of " + HOTELS.length + " curated hotels";
      }

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div class="empty-state" style="grid-column: 1 / -1;">' +
          "<h3>No hotels match your filters</h3>" +
          "<p>Try clearing your search term or widening your maximum price and star rating.</p>" +
          '<button type="button" class="btn btn-zahaa-primary" id="emptyResetBtn">Reset All Filters</button>' +
          "</div>";
        const emptyResetBtn = document.getElementById("emptyResetBtn");
        if (emptyResetBtn) {
          emptyResetBtn.addEventListener("click", clearFilters);
        }
        return;
      }

      grid.innerHTML = filtered
        .map(function (hotel) {
          const isCompared = compareIds.indexOf(hotel.id) !== -1;
          const compareBtnText = isCompared ? "Added to Compare" : "Add to Compare";
          const compareBtnClass = isCompared
            ? "btn btn-zahaa-outline btn-sm is-active"
            : "btn btn-zahaa-outline btn-sm";

          return (
            '<article class="hotel-card">' +
            '<div class="hotel-card-media">' +
            '<img src="' + resolveAssetPath(hotel.image) + '" alt="' + hotel.name + ' in ' + hotel.city + '">' +
            '<span class="hotel-city-badge">' + hotel.city + "</span>" +
            "</div>" +
            '<div class="hotel-card-body">' +
            '<div class="hotel-card-top">' +
            '<h2 class="hotel-card-title">' + hotel.name + "</h2>" +
            '<span class="hotel-rating" aria-label="' + hotel.rating + ' out of 5 stars">' +
            renderStars(hotel.rating) +
            '<span class="hotel-rating-num">' + hotel.rating + ".0</span>" +
            "</span>" +
            "</div>" +
            '<p class="hotel-location">' + hotel.location + "</p>" +
            '<p class="hotel-summary">' + hotel.shortSummary + "</p>" +
            '<div class="hotel-card-footer">' +
            '<div class="hotel-price"><strong>' + formatPrice(hotel.price) + "</strong> <span>/ night</span></div>" +
            '<div class="hotel-card-actions">' +
            '<a class="btn btn-zahaa-primary btn-sm" href="hotel-details.html?id=' + encodeURIComponent(hotel.id) + '">View Details</a>' +
            '<button type="button" class="' + compareBtnClass + '" data-compare-id="' + hotel.id + '">' +
            compareBtnText +
            "</button>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      grid.querySelectorAll("[data-compare-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const hotelId = btn.getAttribute("data-compare-id");
          toggleCompareHotel(hotelId);
          updateCompareBanner();
          renderHotels();
        });
      });
    }

    function clearFilters() {
      if (searchInput) searchInput.value = "";
      if (maxPriceFilter) maxPriceFilter.value = "";
      if (minRatingFilter) minRatingFilter.value = "";
      renderHotels();
    }

    if (searchInput) searchInput.addEventListener("input", renderHotels);
    if (maxPriceFilter) maxPriceFilter.addEventListener("change", renderHotels);
    if (minRatingFilter) minRatingFilter.addEventListener("change", renderHotels);
    if (resetBtn) resetBtn.addEventListener("click", clearFilters);

    updateCompareBanner();
    renderHotels();
  }

  /* ------------------------------------------------------------------------
     Dynamic Hotel Details Page (pages/hotel-details.html)
     ------------------------------------------------------------------------ */
  function initHotelDetailsPage() {
    const container = document.getElementById("hotelDetailsContainer");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("id");
    const hotel = getHotelById(requestedId) || HOTELS[0];

    document.title = hotel.name + " | ZAHAA Hotels";

    const isCompared = getCompareList().indexOf(hotel.id) !== -1;
    const compareCount = getCompareList().length;

    container.innerHTML =
      '<div class="details-topbar">' +
      '<a class="breadcrumb" href="hotels.html">&larr; Back to Stays</a>' +
      '<a class="btn btn-zahaa-outline btn-sm" href="compare.html">Compare List (<span data-compare-count>' +
      compareCount +
      "</span>/2)</a>" +
      "</div>" +
      '<div class="details-header">' +
      "<div>" +
      '<span class="section-label">' + hotel.city + " · Curated Stay</span>" +
      "<h1>" + hotel.name + "</h1>" +
      '<div class="details-meta">' +
      "<span>" + hotel.location + "</span>" +
      '<span class="hotel-rating">' + renderStars(hotel.rating) + '<span class="hotel-rating-num">' + hotel.rating + ".0 Stars</span></span>" +
      "</div>" +
      "</div>" +
      '<div class="details-price-box">' +
      "<div>" +
      '<span class="details-price-value">' + formatPrice(hotel.price) + "</span>" +
      '<span class="details-price-note">Sample rate per night</span>' +
      "</div>" +
      '<button type="button" id="detailsCompareBtn" class="btn ' +
      (isCompared ? "btn-zahaa-outline is-active" : "btn-zahaa-primary") +
      '">' +
      (isCompared ? "Added to Compare" : "Add to Compare") +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="gallery-layout">' +
      '<div class="gallery-main" data-lightbox-index="0" role="button" tabindex="0" aria-label="Open main hotel image">' +
      '<img src="' + resolveAssetPath(hotel.gallery[0].src) + '" alt="' + hotel.gallery[0].caption + '">' +
      '<span class="gallery-hint">Click to view gallery</span>' +
      "</div>" +
      '<div class="gallery-thumbs">' +
      hotel.gallery
        .slice(1)
        .map(function (item, idx) {
          const galleryIdx = idx + 1;
          return (
            '<div class="gallery-thumb" data-lightbox-index="' + galleryIdx + '" role="button" tabindex="0" aria-label="Open ' + item.caption + '">' +
            '<img src="' + resolveAssetPath(item.src) + '" alt="' + item.caption + '">' +
            '<span class="gallery-hint">Expand</span>' +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<div class="details-content-grid">' +
      '<div class="details-card">' +
      "<h2>About " + hotel.name + "</h2>" +
      "<p>" + hotel.description + "</p>" +
      '<h3 style="font-size:1.15rem; margin-top:18px;">Stay Highlights</h3>' +
      '<ul class="highlights-list">' +
      hotel.highlights
        .map(function (item) {
          return "<li>" + item + "</li>";
        })
        .join("") +
      "</ul>" +
      "</div>" +
      '<div class="accordion-group">' +
      '<div class="accordion-item open">' +
      '<button type="button" class="accordion-trigger" aria-expanded="true">' +
      "<span>Room Information</span>" +
      '<span class="accordion-icon" aria-hidden="true">+</span>' +
      "</button>" +
      '<div class="accordion-panel">' +
      hotel.rooms
        .map(function (room) {
          return (
            '<div class="room-tier">' +
            '<div class="room-tier-header"><strong>' + room.title + "</strong><span>" + room.price + "</span></div>" +
            "<p>" + room.details + "</p>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<div class="accordion-item">' +
      '<button type="button" class="accordion-trigger" aria-expanded="false">' +
      "<span>Facilities &amp; Amenities</span>" +
      '<span class="accordion-icon" aria-hidden="true">+</span>' +
      "</button>" +
      '<div class="accordion-panel">' +
      '<div class="facilities-tags">' +
      hotel.facilities
        .map(function (fac) {
          return '<span class="facility-tag">' + fac + "</span>";
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    // Details Compare button
    const detailsCompareBtn = document.getElementById("detailsCompareBtn");
    if (detailsCompareBtn) {
      detailsCompareBtn.addEventListener("click", function () {
        toggleCompareHotel(hotel.id);
        const nowCompared = getCompareList().indexOf(hotel.id) !== -1;
        detailsCompareBtn.textContent = nowCompared ? "Added to Compare" : "Add to Compare";
        detailsCompareBtn.className = "btn " + (nowCompared ? "btn-zahaa-outline is-active" : "btn-zahaa-primary");
      });
    }

    // Accordion behavior
    container.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const item = trigger.parentElement;
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });

    // Gallery Lightbox Modal
    initGalleryLightbox(hotel.gallery);
  }

  function initGalleryLightbox(galleryItems) {
    const modal = document.getElementById("lightboxModal");
    const modalImage = document.getElementById("lightboxImage");
    const modalCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!modal || !modalImage || !modalCaption) return;

    let activeIndex = 0;

    function showSlide(index) {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      modalImage.src = resolveAssetPath(item.src);
      modalImage.alt = item.caption;
      modalCaption.textContent = item.caption + " (" + (activeIndex + 1) + " / " + galleryItems.length + ")";
    }

    function openLightbox(index) {
      showSlide(index);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-lightbox-index]").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        openLightbox(Number(thumb.getAttribute("data-lightbox-index")));
      });
      thumb.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(Number(thumb.getAttribute("data-lightbox-index")));
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showSlide(activeIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showSlide(activeIndex + 1);
      });
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!modal.classList.contains("open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
      if (event.key === "ArrowRight") showSlide(activeIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     Compare Page (pages/compare.html)
     ------------------------------------------------------------------------ */
  function initComparePage() {
    const compareContainer = document.getElementById("compareContainer");
    if (!compareContainer) return;

    const clearAllBtn = document.getElementById("clearCompareBtn");
    const compareCountText = document.getElementById("compareCountText");

    function renderCompareView() {
      const params = new URLSearchParams(window.location.search);
      const urlIdsParam = params.get("ids");
      const compareIds = urlIdsParam
        ? urlIdsParam
            .split(",")
            .map(function (id) {
              return id.trim();
            })
            .filter(function (id) {
              return Boolean(getHotelById(id));
            })
            .slice(0, MAX_COMPARE_HOTELS)
        : getCompareList();
      const selectedHotels = compareIds.map(getHotelById).filter(Boolean);

      if (compareCountText) {
        compareCountText.textContent =
          selectedHotels.length + " of " + MAX_COMPARE_HOTELS + " hotels selected for comparison";
      }

      if (clearAllBtn) {
        clearAllBtn.style.display = selectedHotels.length > 0 ? "inline-flex" : "none";
      }

      if (selectedHotels.length === 0) {
        compareContainer.innerHTML =
          '<div class="empty-state">' +
          "<h3>No hotels selected yet</h3>" +
          "<p>Choose up to two stays from our Stays page to compare prices, star ratings, locations, and descriptions side by side.</p>" +
          '<a class="btn btn-zahaa-primary" href="hotels.html">Explore Stays</a>' +
          "</div>";
        return;
      }

      const cardsHtml = selectedHotels
        .map(function (hotel) {
          return (
            '<article class="compare-card">' +
            '<img src="' + resolveAssetPath(hotel.image) + '" alt="' + hotel.name + '">' +
            '<div class="compare-card-body">' +
            '<span class="section-label">' + hotel.city + "</span>" +
            "<h2>" + hotel.name + "</h2>" +
            '<table class="compare-meta-table">' +
            "<tr><th>Location</th><td>" + hotel.location + "</td></tr>" +
            "<tr><th>Star Rating</th><td>" + renderStars(hotel.rating) + " (" + hotel.rating + ".0)</td></tr>" +
            "<tr><th>Price / Night</th><td>" + formatPrice(hotel.price) + "</td></tr>" +
            "</table>" +
            '<p class="compare-description">' + hotel.description + "</p>" +
            '<div class="compare-actions">' +
            '<a class="btn btn-zahaa-outline btn-sm" href="hotel-details.html?id=' + encodeURIComponent(hotel.id) + '">View Details</a>' +
            '<button type="button" class="btn btn-danger-outline btn-sm" data-remove-id="' + hotel.id + '">Remove</button>' +
            "</div>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");

      const secondSlotHtml =
        selectedHotels.length === 1
          ? '<div class="compare-slot-placeholder">' +
            "<h3>Add a second hotel</h3>" +
            "<p>Select one more stay from the hotels catalog to compare both properties side by side.</p>" +
            '<a class="btn btn-zahaa-primary" href="hotels.html">Browse More Stays</a>' +
            "</div>"
          : "";

      compareContainer.innerHTML = '<div class="compare-grid">' + cardsHtml + secondSlotHtml + "</div>";

      compareContainer.querySelectorAll("[data-remove-id]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const removeId = btn.getAttribute("data-remove-id");
          const updated = getCompareList().filter(function (id) {
            return id !== removeId;
          });
          saveCompareList(updated);
          renderCompareView();
          showToast("Hotel removed from comparison.");
        });
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", function () {
        saveCompareList([]);
        renderCompareView();
        showToast("Comparison list cleared.");
      });
    }

    renderCompareView();
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation (pages/contact.html)
     ------------------------------------------------------------------------ */
  function initContactPage() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successBanner = document.getElementById("contactSuccess");

    function setFieldError(inputEl, errorEl, message) {
      if (message) {
        inputEl.classList.add("input-error");
        errorEl.textContent = message;
        return false;
      }
      inputEl.classList.remove("input-error");
      errorEl.textContent = "";
      return true;
    }

    function validateForm() {
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const validName = setFieldError(
        nameInput,
        nameError,
        nameVal.length < 2 ? "Please enter your full name (at least 2 characters)." : ""
      );

      const validEmail = setFieldError(
        emailInput,
        emailError,
        !emailPattern.test(emailVal) ? "Please enter a valid email address." : ""
      );

      const validMessage = setFieldError(
        messageInput,
        messageError,
        messageVal.length < 10 ? "Please write a message of at least 10 characters." : ""
      );

      return validName && validEmail && validMessage;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (successBanner) successBanner.classList.remove("show");

      if (validateForm()) {
        if (successBanner) {
          successBanner.textContent =
            "Thank you, " +
            nameInput.value.trim() +
            "! Your inquiry has been validated in this frontend demo (no message was sent to a live server).";
          successBanner.classList.add("show");
        }
        form.reset();
      }
    });

    [nameInput, emailInput, messageInput].forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.classList.contains("input-error")) {
          validateForm();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Initialize on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    updateCompareBadges();
    initMobileMenu();
    initDropdownMenus();
    initHotelsPage();
    initHotelDetailsPage();
    initComparePage();
    initContactPage();
  });
})();
