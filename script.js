
// ============================================
// LAGOS SHORTLET BOSS
// COMPLETE WEBSITE INTERACTIONS
// ============================================

const $ = id => document.getElementById(id);

const WHATSAPP_NUMBER = "2348074691471";

// ============================================
// MOBILE NAVIGATION
// ============================================

const menuToggle = $("menuToggle");
const mainNav = $("mainNav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("open");

  menuToggle.textContent =
    mainNav.classList.contains("open") ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

// ============================================
// DATE HELPERS
// ============================================

function getToday() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

function addOneDay(value) {
  const date = new Date(value + "T00:00:00");
  date.setDate(date.getDate() + 1);

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}

const today = getToday();

const checkin = $("checkin");
const checkout = $("checkout");

checkin.min = today;
checkout.min = today;

checkin.addEventListener("change", () => {
  if (!checkin.value) return;

  checkout.min = addOneDay(checkin.value);

  if (
    checkout.value &&
    checkout.value <= checkin.value
  ) {
    checkout.value = "";
  }
});

// ============================================
// WHATSAPP FUNCTION
// ============================================

function openWhatsApp(message) {
  const url =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");
}

// ============================================
// APARTMENT DETAILS POPUP
// ============================================

const detailsModal = $("detailsModal");
const closeModal = $("closeModal");

const viewButtons =
  document.querySelectorAll(".view-details");

function openApartment(button) {

  const name = button.dataset.name;
  const location = button.dataset.location;
  const image = button.dataset.image;
  const description = button.dataset.description;
  const bedrooms = button.dataset.bedrooms;
  const capacity = button.dataset.guests;

  $("modalTitle").textContent = name;
  $("modalLocation").textContent = "📍 " + location;
  $("modalDescription").textContent = description;
  $("modalBedrooms").textContent = bedrooms;
  $("modalGuests").textContent = capacity;

  $("modalImage").src = image;
  $("modalImage").alt = name;

  $("bookingApartment").value = name;

  // Reset booking form for the selected apartment
  $("popupBookingForm").reset();

  $("bookingApartment").value = name;

  // Carry over dates from the main search
  $("popupCheckin").value = checkin.value;
  $("popupCheckout").value = checkout.value;

  $("popupCheckin").min = today;

  $("popupCheckout").min =
    checkin.value ? addOneDay(checkin.value) : today;

  // Open popup
  detailsModal.classList.add("active");

  document.body.classList.add("modal-open");

  detailsModal.scrollTop = 0;

  const modalContent =
    detailsModal.querySelector(".modal-content");

  modalContent.scrollTop = 0;
}

viewButtons.forEach(button => {
  button.addEventListener("click", () => {
    openApartment(button);
  });
});

// ============================================
// CLOSE POPUP
// ============================================

function hideModal() {
  detailsModal.classList.remove("active");
  document.body.classList.remove("modal-open");
}

closeModal.addEventListener("click", hideModal);

detailsModal.addEventListener("click", event => {
  if (event.target === detailsModal) {
    hideModal();
  }
});

document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    detailsModal.classList.contains("active")
  ) {
    hideModal();
  }
});

// ============================================
// POPUP BOOKING DATE VALIDATION
// ============================================

const popupCheckin = $("popupCheckin");
const popupCheckout = $("popupCheckout");

popupCheckin.addEventListener("change", () => {

  if (!popupCheckin.value) return;

  popupCheckout.min = addOneDay(popupCheckin.value);

  if (
    popupCheckout.value &&
    popupCheckout.value <= popupCheckin.value
  ) {
    popupCheckout.value = "";
  }
});

// ============================================
// POPUP BOOKING SUBMISSION
// ============================================

const popupBookingForm = $("popupBookingForm");

popupBookingForm.addEventListener("submit", event => {

  event.preventDefault();

  const apartment = $("bookingApartment").value;
  const name = $("guestName").value.trim();
  const phone = $("guestPhone").value.trim();

  const arrival = popupCheckin.value;
  const departure = popupCheckout.value;

  const numberOfGuests = $("popupGuests").value;

  const additionalInfo =
    $("guestMessage").value.trim() || "None";

  if (!apartment || !name || !phone ||
      !arrival || !departure || !numberOfGuests) {

    alert("Please complete all required booking fields.");
    return;
  }

  if (departure <= arrival) {
    alert("Check-out must be after check-in.");
    return;
  }

  const message = `
Hello Lagos Shortlet Boss!

I would like to make a reservation enquiry.

APARTMENT DETAILS
Apartment: ${apartment}

GUEST DETAILS
Full Name: ${name}
Phone Number: ${phone}
Number of Guests: ${numberOfGuests}

BOOKING DATES
Check-in: ${arrival}
Check-out: ${departure}

ADDITIONAL INFORMATION
${additionalInfo}

Please confirm availability and the total booking price.

Thank you.
  `.trim();

  openWhatsApp(message);

});

// ============================================
// QUICK BOOK NOW BUTTONS
// ============================================

document.querySelectorAll(".book-apartment").forEach(button => {

  button.addEventListener("click", () => {

    const apartment = button.dataset.name;

    const message = `
Hello Lagos Shortlet Boss!

I am interested in booking:

Apartment: ${apartment}

Please provide the availability, rates and booking information.

Thank you.
    `.trim();

    openWhatsApp(message);

  });

});

// ============================================
// APARTMENT SEARCH
// ============================================

const searchBtn = $("searchBtn");

const apartmentCards =
  document.querySelectorAll(".apartment-card");

const noResults = $("noResults");

searchBtn.addEventListener("click", () => {

  const selectedLocation = $("location").value;

  const selectedGuests = Number($("guests").value);

  if (
    checkin.value &&
    checkout.value &&
    checkout.value <= checkin.value
  ) {
    alert("Please select a valid check-out date.");
    return;
  }

  let matchesFound = 0;

  apartmentCards.forEach(card => {

    const apartmentLocation = card.dataset.location;

    const capacity = Number(card.dataset.guests);

    const locationMatches =
      !selectedLocation ||
      apartmentLocation === selectedLocation;

    const guestMatches =
      capacity >= selectedGuests;

    const matches = locationMatches && guestMatches;

    card.style.display = matches ? "" : "none";

    if (matches) matchesFound++;

  });

  noResults.style.display =
    matchesFound === 0 ? "block" : "none";

  $("apartments").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});

// ============================================
// GALLERY IMAGE VIEWER
// ============================================

document.querySelectorAll(".gallery-grid img").forEach(image => {

  image.addEventListener("click", () => {

    const viewer = document.createElement("div");

    viewer.className = "gallery-viewer";

    const enlargedImage = document.createElement("img");

    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;

    viewer.appendChild(enlargedImage);

    document.body.appendChild(viewer);

    viewer.addEventListener("click", () => {
      viewer.remove();
    });

  });

});

// ============================================
// FLOATING SCROLL REVEAL
// ============================================

const revealElements = document.querySelectorAll(
  ".apartment-card, .service-card, .review-card, .step, .gallery-grid img, .about-content, .section-heading, .faq-list, .amenities, .contact-banner"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          revealObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach(element => {
    element.classList.add("revealed");
  });

}

// ============================================
// COPYRIGHT YEAR
// ============================================

const copyright = document.querySelector(".copyright");

if (copyright) {

  copyright.textContent =
    `© ${new Date().getFullYear()} Lagos Shortlet Boss. All rights reserved.`;

}

console.log("Lagos Shortlet Boss website loaded successfully.");
