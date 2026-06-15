document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".hotel-navbar");

    const updateNavbar = () => {
        if (!navbar || navbar.classList.contains("solid")) return;
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar);

    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.16 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const bookingForm = document.getElementById("bookingForm");
    if (!bookingForm) return;

    const checkIn = document.getElementById("check_in");
    const checkOut = document.getElementById("check_out");
    const today = new Date().toISOString().split("T")[0];

    if (checkIn && checkOut) {
        checkIn.min = today;
        checkOut.min = today;

        checkIn.addEventListener("change", () => {
            checkOut.min = checkIn.value || today;
            validateDates();
        });

        checkOut.addEventListener("change", validateDates);
    }

    function validateDates() {
        if (!checkIn || !checkOut || !checkIn.value || !checkOut.value) return true;
        const valid = new Date(checkOut.value) > new Date(checkIn.value);
        checkOut.setCustomValidity(valid ? "" : "Check-out must be after check-in.");
        return valid;
    }

    const roomFromUrl = new URLSearchParams(window.location.search).get("room");
    const roomType = document.getElementById("room_type");

    if (roomFromUrl && roomType) {
        roomType.value = roomFromUrl;
    }

    bookingForm.addEventListener("submit", (event) => {
        validateDates();

        if (!bookingForm.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            bookingForm.classList.add("was-validated");
            return;
        }

        event.preventDefault();
        const data = Object.fromEntries(new FormData(bookingForm).entries());
        const bookings = JSON.parse(localStorage.getItem("indraniHotelBookings") || "[]");
        bookings.push({ ...data, created_at: new Date().toISOString() });
        localStorage.setItem("indraniHotelBookings", JSON.stringify(bookings));

        const message = document.getElementById("formMessage");
        if (message) {
            message.className = "alert alert-success";
            message.textContent = "Booking enquiry submitted successfully.";
        }

        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
    });
});
