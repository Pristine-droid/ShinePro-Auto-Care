// Get appointment display container
const appointmentContainer = document.getElementById("appointmentList");

// Get appointments from localStorage
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// Display appointments
function displayAppointments() {

    if (!appointmentContainer) return;

    appointmentContainer.innerHTML = "";

    // Check if there are appointments
    if (appointments.length === 0) {

        appointmentContainer.innerHTML =
            "<p>You have no appointments booked yet.</p>";

        return;
    }

    // Loop through appointments
    appointments.forEach(function(appointment) {

        const appointmentCard = document.createElement("div");

        appointmentCard.className = "appointment-card";

        appointmentCard.innerHTML = `
            <h3>${appointment.package}</h3>

            <p><strong>Customer:</strong> ${appointment.customerName}</p>

            <p><strong>Phone:</strong> ${appointment.customerPhone}</p>

            <p><strong>Vehicle:</strong> ${appointment.vehicle}</p>

            <p><strong>Date:</strong> ${appointment.date}</p>

            <p><strong>Time:</strong> ${appointment.time}</p>

            <p><strong>Status:</strong> ${appointment.status}</p>

            <button class="cancel-btn" data-id="${appointment.id}">
                Cancel Appointment
            </button>
        `;

        appointmentContainer.appendChild(appointmentCard);

    });

}

// Cancel appointment
if (appointmentContainer) {

    appointmentContainer.addEventListener("click", function(event) {

        if (event.target.classList.contains("cancel-btn")) {

            const appointmentId = event.target.dataset.id;

            const confirmCancel = confirm(
                "Are you sure you want to cancel this appointment?"
            );

            if (confirmCancel) {

                appointments = appointments.filter(function(appointment) {
                    return appointment.id !== appointmentId;
                });

                // Update localStorage
                localStorage.setItem(
                    "appointments",
                    JSON.stringify(appointments)
                );

                // Refresh appointment display
                displayAppointments();

                alert("Appointment cancelled successfully.");

            }

        }

    });

}

// Display appointments when page loads
displayAppointments();