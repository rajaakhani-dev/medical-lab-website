
const table = document.getElementById("appointmentTable");
const searchInput = document.getElementById("searchInput");

let appointments = [];

function getAppointments() {
  appointments = JSON.parse(
    localStorage.getItem("medicareAppointments") || "[]"
  );

  updateDashboard();
  renderAppointments();
}

function updateDashboard() {
  document.getElementById("totalCount").textContent =
    appointments.length;

  document.getElementById("pendingCount").textContent =
    appointments.filter(a => a.status === "Pending").length;

  document.getElementById("confirmedCount").textContent =
    appointments.filter(a => a.status === "Confirmed").length;

  document.getElementById("completedCount").textContent =
    appointments.filter(a => a.status === "Completed").length;
}

function renderAppointments() {
  const search = searchInput.value.toLowerCase().trim();

  const filtered = appointments.filter(a =>
    String(a.patientName || "").toLowerCase().includes(search) ||
    String(a.testName || "").toLowerCase().includes(search)
  );

  table.innerHTML = "";

  document.getElementById("emptyMessage").textContent =
    filtered.length === 0
      ? "No appointments found."
      : "";

  filtered.forEach(a => {
    const row = document.createElement("tr");

    const values = [
      a.patientName,
      a.phone,
      a.testName,
      a.date
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value || "-";
      row.appendChild(cell);
    });

    const statusCell = document.createElement("td");
    const status = document.createElement("span");

    status.className = "status " + String(a.status || "Pending").toLowerCase();
    status.textContent = a.status || "Pending";

    statusCell.appendChild(status);
    row.appendChild(statusCell);

    const actionCell = document.createElement("td");

    if (a.status === "Pending") {
      const confirmBtn = createButton("Confirm", "confirm-btn", () => {
        updateStatus(a.id, "Confirmed");
      });
      actionCell.appendChild(confirmBtn);
    }

    if (a.status === "Confirmed") {
      const completeBtn = createButton("Complete", "complete-btn", () => {
        updateStatus(a.id, "Completed");
      });
      actionCell.appendChild(completeBtn);
    }

    const deleteBtn = createButton("Delete", "delete-btn", () => {
      deleteAppointment(a.id);
    });

    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    table.appendChild(row);
  });
}

function createButton(text, className, callback) {
  const button = document.createElement("button");

  button.textContent = text;
  button.className = "action-btn " + className;
  button.addEventListener("click", callback);

  return button;
}

function updateStatus(id, newStatus) {
  appointments = appointments.map(a =>
    a.id === id ? { ...a, status: newStatus } : a
  );

  saveAppointments();
}

function deleteAppointment(id) {
  if (!confirm("Are you sure you want to delete this appointment?")) {
    return;
  }

  appointments = appointments.filter(a => a.id !== id);

  saveAppointments();
}

function saveAppointments() {
  localStorage.setItem(
    "medicareAppointments",
    JSON.stringify(appointments)
  );

  updateDashboard();
  renderAppointments();
}

searchInput.addEventListener("input", renderAppointments);

document.getElementById("refreshBtn").addEventListener("click", () => {
  searchInput.value = "";
  getAppointments();
});

// Initial Load
getAppointments();
