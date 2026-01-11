let currentStep = 1;

// NAVBAR TOGGLE
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

function goToStep(step) {
    document.querySelectorAll(".step-section").forEach(sec => sec.classList.remove("active"));
    document.querySelector(`#step-${step}`).classList.add("active");

    document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
    document.querySelector(`#indicator-${step}`).classList.add("active");

    currentStep = step;
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".next-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if(currentStep < 4) goToStep(currentStep + 1);
    });
});
document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        if(currentStep > 1) goToStep(currentStep - 1);
    });
});

function searchFlights() {
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const date = document.getElementById("date").value;

    if (!from || !to || !date) { alert("Please fill all flight details!"); return; }

    document.getElementById("flight-results").innerHTML = `
        <div class="booking-card">
            <p><strong>From:</strong> ${from}</p>
            <p><strong>To:</strong> ${to}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Airline:</strong> SkyWings Air — ₹7,999</p>
        </div>
    `;
    localStorage.setItem("flightData", JSON.stringify({from,to,date}));
}

function searchHotels() {
    const city = document.getElementById("hotel-city").value;
    const nights = document.getElementById("hotel-nights").value;
    if (!city || !nights) { alert("Please fill hotel details!"); return; }

    document.getElementById("hotel-results").innerHTML = `
        <div class="booking-card">
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Nights:</strong> ${nights}</p>
            <p><strong>Hotel:</strong> SkyWings Royal Suites — ₹4,499/night</p>
        </div>
    `;
    localStorage.setItem("hotelData", JSON.stringify({city,nights}));
}

function addTimeline() {
    const time = document.getElementById("event-time").value;
    const activity = document.getElementById("event-activity").value;
    if(!time || !activity){ alert("Enter time and activity"); return; }

    const timeline = document.getElementById("timeline");
    const item = document.createElement("div");
    item.classList.add("timeline-item");
    item.innerHTML = `<strong>${time}</strong> <small>${activity}</small>`;
    timeline.appendChild(item);

    let events = JSON.parse(localStorage.getItem("itinerary")) || [];
    events.push({time, activity});
    localStorage.setItem("itinerary", JSON.stringify(events));

    document.getElementById("event-time").value = "";
    document.getElementById("event-activity").value = "";
}

function buildSummary() {
    const flight = JSON.parse(localStorage.getItem("flightData")) || {};
    const hotel = JSON.parse(localStorage.getItem("hotelData")) || {};
    const itinerary = JSON.parse(localStorage.getItem("itinerary")) || [];

    const summary = document.getElementById("final-summary");
    summary.innerHTML = `
        <div class="booking-card">
            <h3>Flight</h3>
            <p><strong>From:</strong> ${flight.from||'—'}</p>
            <p><strong>To:</strong> ${flight.to||'—'}</p>
            <p><strong>Date:</strong> ${flight.date||'—'}</p>
        </div>
        <div class="booking-card">
            <h3>Hotel</h3>
            <p><strong>City:</strong> ${hotel.city||'—'}</p>
            <p><strong>Nights:</strong> ${hotel.nights||'—'}</p>
        </div>
        <div class="booking-card">
            <h3>Itinerary</h3>
            ${itinerary.length ? itinerary.map(ev => `<p><strong>${ev.time}:</strong> ${ev.activity}</p>`).join("") : "<p>No events added</p>"}
        </div>
    `;
}

function completeBooking() {
    alert("🎉 Booking Successful! Your SkyWings journey is ready!");
    localStorage.clear();
}
