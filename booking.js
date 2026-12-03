// Get the booking form
const bookingForm = document.getElementById("bookingForm");

// Get existing appointments from localStorage
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// Save appointments to localStorage
function saveAppointments() {
    localStorage.setItem("appointments", JSON.stringify(appointments));
}

// Listen for form submission
if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get customer information
        const customerName = document.getElementById("customerName").value.trim();

        const customerPhone = document.getElementById("customerPhone").value.trim();

        const packageName = document.getElementById("package").value;

        const vehicle = document.getElementById("vehicle").value;

        const date = document.getElementById("date").value;

        const time = document.getElementById("time").value;

        // Validate form fields
        if (!customerName || !customerPhone || !packageName ||
            !vehicle || !date || !time) {

            alert("Please fill in all fields.");
            return;
        }

        // Prevent past dates and times
        const selectedDateTime = new Date(`${date}T${time}`);

        if (selectedDateTime <= new Date()) {
            alert("Please select a future appointment date and time.");
            return;
        }

        // Create appointment object
        const appointment = {
            id: Date.now().toString(),
            customerName: customerName,
            customerPhone: customerPhone,
            package: packageName,
            vehicle: vehicle,
            date: date,
            time: time,
            status: "Confirmed"
        };

        // Add appointment to array
        appointments.push(appointment);

        // Save appointment
        saveAppointments();

        alert("Your appointment has been booked successfully!");

        // Reset booking form
        bookingForm.reset();

    });
}