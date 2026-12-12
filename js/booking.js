document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("appointmentForm");

    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const appointment = {
            id: Date.now(),
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            test: document.getElementById("test").value,
            date: document.getElementById("date").value,
            message: document.getElementById("message")?.value.trim() || "",
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        if (!appointment.name || !appointment.phone ||
            !appointment.test || !appointment.date) {
            alert("Please fill all required fields.");
            return;
        }

        if (!window.MediCareStorage) {
            alert("Storage file is not loaded.");
            return;
        }

        const saved = MediCareStorage.add(
            "medicareAppointments",
            appointment
        );

        if (saved) {
            alert("Your appointment request has been submitted!");
            form.reset();
        } else {
            alert("Unable to save appointment. Please try again.");
        }
    });
});