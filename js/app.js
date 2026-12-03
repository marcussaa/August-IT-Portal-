// 1. ARRAY of clinical IT hardware assets
const hospitalDevices = [
  { id: "WS-101", name: "Emergency Triage Workstation", department: "Emergency Room", status: "Online" },
  { id: "PR-204", name: "Pharmacy Zebra Label Printer", department: "Pharmacy", status: "Offline" },
  { id: "IM-309", name: "Radiology PACS Diagnostic Monitor", department: "Radiology", status: "Online" },
  { id: "TB-412", name: "Surgical Ward Mobile Tablet", department: "Surgery", status: "Maintenance" },
  { id: "SC-515", name: "Patient Intake Barcode Scanner", department: "Admissions", status: "Online" }
];

// Function to render devices using a LOOP and CONDITIONAL STATEMENTS
function renderDevices(filterStatus) {
  const container = document.getElementById("device-container");
  if (!container) return;

  container.innerHTML = "";

  for (let i = 0; i < hospitalDevices.length; i++) {
    const device = hospitalDevices[i];

    // Conditional check for dropdown filter
    if (filterStatus !== "All" && device.status !== filterStatus) {
      continue;
    }

    const card = document.createElement("div");
    card.classList.add("device-card");

    // Conditional statement to apply status styling and badge text
    let statusBadge = "";
    if (device.status === "Offline") {
      card.classList.add("status-offline");
      statusBadge = "CRITICAL: Offline - Dispatch Technician";
    } else if (device.status === "Maintenance") {
      card.classList.add("status-maintenance");
      statusBadge = "SCHEDULED: Firmware Update in Progress";
    } else {
      card.classList.add("status-online");
      statusBadge = "OPERATIONAL: Connected to Network";
    }

    card.innerHTML = `
      <h3>${device.name} (${device.id})</h3>
      <p><strong>Department:</strong> ${device.department}</p>
      <p><strong>Status:</strong> ${statusBadge}</p>
    `;

    container.appendChild(card);
  }
}

// Initialize device list and filter listener on equipment.html
const statusFilter = document.getElementById("status-filter");
if (statusFilter) {
  renderDevices("All");
  statusFilter.addEventListener("change", function () {
    renderDevices(statusFilter.value);
  });
}

// 2. WEB FORM VALIDATION on ticket.html
const ticketForm = document.getElementById("support-form");
if (ticketForm) {
  ticketForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const staffName = document.getElementById("staff-name").value.trim();
    const staffEmail = document.getElementById("staff-email").value.trim();
    const issueDesc = document.getElementById("issue-desc").value.trim();
    const responseBox = document.getElementById("form-response");

    // Conditional validation
    if (staffName === "" || staffEmail === "" || issueDesc === "") {
      responseBox.style.color = "#dc2626";
      responseBox.textContent = "Error: Please fill out all required fields before submitting.";
    } else {
      const ticketNumber = Math.floor(1000 + Math.random() * 9000);
      responseBox.style.color = "#16a34a";
      responseBox.textContent = `Success! Ticket #AIT-${ticketNumber} has been logged for ${staffName}. Confirmation sent to ${staffEmail}.`;
      ticketForm.reset();
    }
  });
}

// 3. INTENTIONAL SECURITY VULNERABILITY DEMO (DOM-based XSS) on security.html
const noteForm = document.getElementById("xss-demo-form");
if (noteForm) {
  noteForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const rawInput = document.getElementById("shift-note-input").value;
    const outputArea = document.getElementById("shift-note-output");

    // VULNERABILITY: Using .innerHTML directly renders unsanitized user input as executable HTML/JS.
    // Secure alternative would be: outputArea.textContent = rawInput;
    outputArea.innerHTML = rawInput;
  });
}