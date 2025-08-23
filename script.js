// Constants
const hourlyRate = 25;

// DOM Elements
const hoursInput = document.getElementById("hours");
const materialsInput = document.getElementById("materials");
const tipInput = document.getElementById("tip");
const totalField = document.getElementById("total");
const grandTotalField = document.getElementById("grandTotal");
const itemsTable = document.getElementById("items").getElementsByTagName("tbody")[0];

// Update Totals
function updateTotals() {
  const hours = parseFloat(hoursInput.value) || 0;
  const materials = parseFloat(materialsInput.value) || 0;
  const tip = parseFloat(tipInput.value) || 0;

  const total = hours * hourlyRate + materials;
  const grandTotal = total + tip;

  totalField.value = total.toFixed(2);
  grandTotalField.value = grandTotal.toFixed(2);
}

// Add Item Row
function addItem() {
  const row = itemsTable.insertRow();

  const descCell = row.insertCell(0);
  const qtyCell = row.insertCell(1);
  const priceCell = row.insertCell(2);
  const totalCell = row.insertCell(3);
  const actionCell = row.insertCell(4);

  descCell.innerHTML = `<input type="text" placeholder="Description">`;
  qtyCell.innerHTML = `<input type="number" value="1" min="0" oninput="updateItemTotal(this)">`;
  priceCell.innerHTML = `<input type="number" value="0" min="0" oninput="updateItemTotal(this)">`;
  totalCell.innerHTML = `<input type="text" readonly>`;
  actionCell.innerHTML = `<button onclick="removeItem(this)">Remove</button>`;
}

// Update Item Total
function updateItemTotal(input) {
  const row = input.closest("tr");
  const qty = parseFloat(row.cells[1].querySelector("input").value) || 0;
  const price = parseFloat(row.cells[2].querySelector("input").value) || 0;
  const total = qty * price;
  row.cells[3].querySelector("input").value = total.toFixed(2);
}

// Remove Item Row
function removeItem(button) {
  const row = button.closest("tr");
  row.remove();
}

// Print Invoice
function printInvoice() {
  window.print();
}

// Download PDF (basic fallback)
function downloadPDF() {
  printInvoice(); // For now, just triggers print dialog
}

// Initial calculation
updateTotals();