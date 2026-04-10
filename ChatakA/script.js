let selectedService = "Haircut";
let duration = 45;

// Set today's date
window.onload = function () {
    let today = new Date();
    let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("todayDate").innerText =
        "Booking for Today: " + today.toLocaleDateString('en-US', options);
};

// Select service
function selectService(service, time, element) {
    selectedService = service;
    duration = time;

    // remove active from all
    document.querySelectorAll(".service").forEach(el => el.classList.remove("active"));

    // add active
    element.classList.add("active");

    document.getElementById("duration").innerText = duration + " minutes";
}

// Confirm booking
function confirmBooking() {
    let name = document.getElementById("name").value;
    let time = document.getElementById("time").value;

    if (!name || !time) {
        alert("Please fill all details");
        return;
    }

    alert(
        "Booking Confirmed!\n\n" +
        "Name: " + name +
        "\nService: " + selectedService +
        "\nTime: " + time +
        "\nDuration: " + duration + " min"
    );
}