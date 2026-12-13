
const menu = document.querySelector(".menu");
const navigation = document.querySelector(".navigation");

menu.addEventListener("click", () => {
    navigation.classList.toggle("open");

    menu.textContent = navigation.classList.contains("open")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menu.textContent = "☰";
    });
});

// Booking form

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const destination = document.getElementById("destination").value;

    document.getElementById("formMessage").textContent =
        `Thank you, ${name}! Your ${destination} travel request has been received.`;

    bookingForm.reset();
});

// Reveal animations

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".destination-card, .intro, .experience-content, .quote"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});
