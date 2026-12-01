
// Wedding Countdown Timer
const weddingDate = new Date("2027-09-18T16:00:00-07:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown-container").textContent =
            "The big day is here!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

// Update immediately
updateCountdown();

// Update every second
setInterval(updateCountdown, 1000);



// RSVP Form - Demo Mode
const rsvpForm = document.getElementById("rsvp-form");
const attendanceDetails = document.getElementById("attendance-details");
const attendanceOptions = document.querySelectorAll(
    'input[name="attendance"]'
);
const guestCount = document.getElementById("guest-count");
const meal = document.getElementById("meal");

// Show or hide attendance details
function updateAttendanceDetails() {
    const selectedAttendance = document.querySelector(
        'input[name="attendance"]:checked'
    );

    const isAttending = selectedAttendance?.value === "yes";

    attendanceDetails.hidden = !isAttending;
    guestCount.disabled = !isAttending;
    meal.disabled = !isAttending;
}

// Listen for attendance changes
attendanceOptions.forEach(function(option) {
    option.addEventListener("change", updateAttendanceDetails);
});

// Set the initial form state
updateAttendanceDetails();

// Handle RSVP submission
rsvpForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const guestName = document.getElementById("guest-name").value;

    document.getElementById("rsvp-message").textContent =
        "Thank you, " + guestName +
        "! This is a demo. Your response has not been saved.";

    rsvpForm.reset();
    updateAttendanceDetails();
});


// Active Navigation Highlight
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    const headerHeight = document.querySelector("header").offsetHeight;
    const scrollPosition = window.scrollY + headerHeight + 30;

    let currentSection = "home";

    navLinks.forEach(function(link) {
        const sectionId = link.getAttribute("href").substring(1);
        const section = document.getElementById(sectionId);

        if (section && section.offsetTop <= scrollPosition) {
            currentSection = sectionId;
        }
    });

    navLinks.forEach(function(link) {
        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// Update navigation when scrolling or resizing
window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("resize", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);

// Set initial active navigation
updateActiveNavigation();
