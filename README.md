function addItem() {
  const table = document.getElementById("items").getElementsByTagName("tbody")[0];
  const row = table.insertRow();

  const descCell = row.insertCell(0);
  const qtyCell = row.insertCell(1);
  const priceCell = row.insertCell(2);
  const totalCell = row.insertCell(3);
  const removeCell = row.insertCell(4);

  descCell.innerHTML = '<input type="text" placeholder="Item description">';
  qtyCell.innerHTML = '<input type="number" value="1" min="1" onchange="updateTotals()" oninput="validateInput(this)">';
  priceCell.innerHTML = '<input type="number" value="0" min="0" step="0.01" onchange="updateTotals()" oninput="validateInput(this)">';
  totalCell.textContent = "£0.00";
  removeCell.innerHTML = '<button onclick="removeItem(this)">Remove</button>';
}

function validateInput(input) {
  if (input.value === '' || input.value < Number(input.min)) {
    input.value = input.min;
  }
}

function removeItem(button) {
  const row = button.parentElement.parentElement;
  row.remove();
  updateTotals();
}

function updateTotals() {
  const rows = document.querySelectorAll("#items tbody tr");
  let grandTotal = 0;

  rows.forEach(row => {
    const qty = row.cells[1].querySelector("input").valueAsNumber || 0;
    const price = row.cells[1].querySelector("input").valueAsNumber || 0;
    const total = qty * price;
    row.cells[2].textContent = "£" + total.toFixed(2);
    grandTotal += total;
  });

  document.getElementById("grandTotal").textContent = "Grand Total: £" + grandTotal.toFixed(2);
}

function printInvoice() {
  window.print();
}

function downloadPDF() {
  const invoice = document.getElementById("invoice");
  const options = {
    margin: 10,
    filename: 'invoice.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };
  html2pdf().from(invoice).set(options).save();
}

// Initialize with one item row on page load
window.onload = function() {
  addItem();
};

