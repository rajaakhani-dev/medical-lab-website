
// Mobile Navbar
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("hidden");

  const isOpen = !navMenu.classList.contains("hidden");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close Navbar After Clicking Link
document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// Current Year
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// Minimum Appointment Date
const appointmentDate = document.getElementById("appointmentDate");

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

appointmentDate.min = localToday;

// Appointment Form
const appointmentForm = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");

appointmentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const patientName = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const testName = document.getElementById("testName").value;
  const date = appointmentDate.value;

  if (!patientName || !phone || !testName || !date) {
    formMessage.textContent = "Please complete all fields.";
    formMessage.className = "sm:col-span-2 text-red-600";
    return;
  }

  if (new Date(date + "T00:00:00") < new Date(localToday + "T00:00:00")) {
    formMessage.textContent = "Please select a valid appointment date.";
    formMessage.className = "sm:col-span-2 text-red-600";
    return;
  }

  // Get Existing Appointments
  const appointments = JSON.parse(
    localStorage.getItem("medicareAppointments") || "[]"
  );

  // New Appointment
  const newAppointment = {
    id: Date.now().toString(),
    patientName,
    phone,
    testName,
    date,
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  // Save to LocalStorage
  appointments.push(newAppointment);

  localStorage.setItem(
    "medicareAppointments",
    JSON.stringify(appointments)
  );

  formMessage.textContent =
    "Appointment request saved successfully! (Demo only)";

  formMessage.className = "sm:col-span-2 text-green-600 font-semibold";

  appointmentForm.reset();
  appointmentDate.min = localToday;
});
