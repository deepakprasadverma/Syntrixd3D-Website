// Syntrix Free Invoicing Application Script
document.addEventListener('DOMContentLoaded', () => {
  // State
  let invoiceData = {
    template: 'classic',
    accentColor: '#6366f1',
    headerColor: '#1e1b4b',
    businessName: 'Syntrix Technologies',
    invoiceNumber: 'INV-2026-0042',
    contactPerson: 'Director of Accounts',
    gstin: '20AABCS1234F1Z5',
    businessEmail: 'billing@syntrix.in',
    businessPhone: '+91 91234 56789',
    businessAddress: 'Main Road, Hazaribagh, Jharkhand - 825301, India',
    invoiceDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0],
    currency: '₹',
    clientName: 'Global Client Corp',
    clientEmail: 'finance@clientcorp.com',
    clientGstin: '27AAAAA0000A1Z5',
    clientAddress: 'Level 4, High-Tech Towers, Business District',
    items: [
      { desc: 'Custom Responsive Website Development & Architecture', qty: 1, rate: 14999 },
      { desc: 'On-Page SEO Optimization & Core Web Vitals Acceleration', qty: 1, rate: 4999 },
      { desc: 'Managed Cloud Hosting & SSL Certificate Setup (1 Year)', qty: 1, rate: 2999 }
    ],
    discount: 5,
    taxRate: 18,
    taxType: 'added', // 'none', 'added', 'included'
    amountPaid: 0,
    bankName: 'State Bank of India',
    accountHolder: 'Syntrix Technologies',
    accountNumber: '394857201948',
    ifsc: 'SBIN0001234',
    upiId: 'syntrix@sbi',
    logoDataUrl: ''
  };

  // DOM Elements
  const templateSelect = document.getElementById('invTemplate');
  const accentColorPicker = document.getElementById('invAccentColor');
  const headerColorPicker = document.getElementById('invHeaderColor');
  const itemsContainer = document.getElementById('invItemsInputs');
  const addItemBtn = document.getElementById('invAddItemBtn');
  const previewContainer = document.getElementById('invoicePreviewSheet');
  const printBtn = document.getElementById('invPrintBtn');
  const logoInput = document.getElementById('invLogoInput');

  // Bind top-level inputs
  const fieldMappings = {
    'invBusinessName': 'businessName',
    'invNumber': 'invoiceNumber',
    'invContactPerson': 'contactPerson',
    'invGstin': 'gstin',
    'invBusinessEmail': 'businessEmail',
    'invBusinessPhone': 'businessPhone',
    'invBusinessAddress': 'businessAddress',
    'invDate': 'invoiceDate',
    'invDueDate': 'dueDate',
    'invCurrency': 'currency',
    'invClientName': 'clientName',
    'invClientEmail': 'clientEmail',
    'invClientGstin': 'clientGstin',
    'invClientAddress': 'clientAddress',
    'invDiscount': 'discount',
    'invTaxRate': 'taxRate',
    'invTaxType': 'taxType',
    'invAmountPaid': 'amountPaid',
    'invBankName': 'bankName',
    'invAccountHolder': 'accountHolder',
    'invAccountNumber': 'accountNumber',
    'invIfsc': 'ifsc',
    'invUpiId': 'upiId'
  };

  // Populate initial values
  Object.keys(fieldMappings).forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.value = invoiceData[fieldMappings[id]];
      el.addEventListener('input', (e) => {
        let val = e.target.value;
        if (id === 'invDiscount' || id === 'invTaxRate' || id === 'invAmountPaid') {
          val = parseFloat(val) || 0;
        }
        invoiceData[fieldMappings[id]] = val;
        renderInvoice();
      });
    }
  });

  // Template select
  templateSelect?.addEventListener('change', (e) => {
    invoiceData.template = e.target.value;
    renderInvoice();
  });

  // Color pickers
  accentColorPicker?.addEventListener('input', (e) => {
    invoiceData.accentColor = e.target.value;
    renderInvoice();
  });

  headerColorPicker?.addEventListener('input', (e) => {
    invoiceData.headerColor = e.target.value;
    renderInvoice();
  });

  // Logo upload
  logoInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (re) => {
        invoiceData.logoDataUrl = re.target.result;
        renderInvoice();
      };
      reader.readAsDataURL(file);
    }
  });

  // Render Item Input Rows
  function renderItemInputs() {
    if (!itemsContainer) return;
    itemsContainer.innerHTML = '';
    invoiceData.items.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'inv-item-row';
      row.innerHTML = `
        <input type="text" class="form-control item-desc" placeholder="Service description" value="${item.desc}">
        <input type="number" class="form-control item-qty" placeholder="Qty" value="${item.qty}" min="1" style="width: 70px;">
        <input type="number" class="form-control item-rate" placeholder="Rate" value="${item.rate}" min="0" style="width: 100px;">
        <button type="button" class="btn-remove-item" title="Remove Item">&times;</button>
      `;

      row.querySelector('.item-desc').addEventListener('input', (e) => {
        invoiceData.items[idx].desc = e.target.value;
        renderInvoice();
      });
      row.querySelector('.item-qty').addEventListener('input', (e) => {
        invoiceData.items[idx].qty = parseFloat(e.target.value) || 0;
        renderInvoice();
      });
      row.querySelector('.item-rate').addEventListener('input', (e) => {
        invoiceData.items[idx].rate = parseFloat(e.target.value) || 0;
        renderInvoice();
      });
      row.querySelector('.btn-remove-item').addEventListener('click', () => {
        if (invoiceData.items.length > 1) {
          invoiceData.items.splice(idx, 1);
          renderItemInputs();
          renderInvoice();
        }
      });

      itemsContainer.appendChild(row);
    });
  }

  addItemBtn?.addEventListener('click', () => {
    invoiceData.items.push({ desc: 'New Service Item', qty: 1, rate: 1000 });
    renderItemInputs();
    renderInvoice();
  });

  // Calculations
  function calculateTotals() {
    let subtotal = 0;
    invoiceData.items.forEach(it => {
      subtotal += (it.qty * it.rate);
    });

    let discountAmount = (subtotal * (invoiceData.discount / 100));
    let discountedSubtotal = subtotal - discountAmount;

    let taxAmount = 0;
    if (invoiceData.taxType === 'added') {
      taxAmount = (discountedSubtotal * (invoiceData.taxRate / 100));
    } else if (invoiceData.taxType === 'included') {
      taxAmount = discountedSubtotal - (discountedSubtotal / (1 + (invoiceData.taxRate / 100)));
    }

    let grandTotal = (invoiceData.taxType === 'added') ? (discountedSubtotal + taxAmount) : discountedSubtotal;
    let balanceDue = Math.max(0, grandTotal - invoiceData.amountPaid);

    return {
      subtotal,
      discountAmount,
      taxAmount,
      grandTotal,
      balanceDue
    };
  }

  // Render Full Invoice HTML
  function renderInvoice() {
    if (!previewContainer) return;
    const totals = calculateTotals();
    const cur = invoiceData.currency;

    previewContainer.className = `invoice-sheet template-${invoiceData.template}`;
    previewContainer.style.setProperty('--inv-accent', invoiceData.accentColor);
    previewContainer.style.setProperty('--inv-header', invoiceData.headerColor);

    const logoHtml = invoiceData.logoDataUrl 
      ? `<img src="${invoiceData.logoDataUrl}" alt="Logo" class="inv-preview-logo">`
      : `<div class="inv-preview-logo-placeholder"><span>${invoiceData.businessName.substring(0, 1)}</span></div>`;

    previewContainer.innerHTML = `
      <div class="inv-top-bar" style="background: ${invoiceData.headerColor}">
        <div class="inv-top-left">
          ${logoHtml}
          <div>
            <h2 class="inv-biz-title">${invoiceData.businessName}</h2>
            <p class="inv-biz-sub">${invoiceData.contactPerson}</p>
          </div>
        </div>
        <div class="inv-top-right">
          <h1 class="inv-type-title">INVOICE</h1>
          <p class="inv-number">#${invoiceData.invoiceNumber}</p>
        </div>
      </div>

      <div class="inv-meta-grid">
        <div class="inv-meta-col">
          <p class="inv-label">ISSUED BY</p>
          <p class="inv-val"><strong>${invoiceData.businessName}</strong></p>
          <p class="inv-val">${invoiceData.businessAddress}</p>
          <p class="inv-val">Email: ${invoiceData.businessEmail}</p>
          <p class="inv-val">Phone: ${invoiceData.businessPhone}</p>
          ${invoiceData.gstin ? `<p class="inv-val">GSTIN: <strong>${invoiceData.gstin}</strong></p>` : ''}
        </div>
        <div class="inv-meta-col">
          <p class="inv-label">BILLED TO</p>
          <p class="inv-val"><strong>${invoiceData.clientName}</strong></p>
          <p class="inv-val">${invoiceData.clientAddress}</p>
          <p class="inv-val">Email: ${invoiceData.clientEmail}</p>
          ${invoiceData.clientGstin ? `<p class="inv-val">Client GSTIN: <strong>${invoiceData.clientGstin}</strong></p>` : ''}
        </div>
        <div class="inv-meta-col inv-date-col">
          <p class="inv-label">INVOICE DATES</p>
          <p class="inv-val">Issue Date: <strong>${invoiceData.invoiceDate}</strong></p>
          <p class="inv-val">Due Date: <strong>${invoiceData.dueDate}</strong></p>
        </div>
      </div>

      <table class="inv-table">
        <thead>
          <tr style="border-bottom: 2px solid ${invoiceData.accentColor}">
            <th style="width: 50%;">Description</th>
            <th style="text-align: center;">Qty</th>
            <th style="text-align: right;">Unit Price</th>
            <th style="text-align: right;">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${invoiceData.items.map(it => `
            <tr>
              <td><strong>${it.desc}</strong></td>
              <td style="text-align: center;">${it.qty}</td>
              <td style="text-align: right;">${cur} ${it.rate.toLocaleString('en-IN')}</td>
              <td style="text-align: right;">${cur} ${(it.qty * it.rate).toLocaleString('en-IN')}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="inv-bottom-section">
        <div class="inv-banking-details">
          <h4 class="inv-subheading">Payment Instructions</h4>
          <p class="inv-val">Bank: <strong>${invoiceData.bankName}</strong></p>
          <p class="inv-val">A/C Name: <strong>${invoiceData.accountHolder}</strong></p>
          <p class="inv-val">A/C Number: <strong>${invoiceData.accountNumber}</strong></p>
          <p class="inv-val">IFSC Code: <strong>${invoiceData.ifsc}</strong></p>
          <p class="inv-val">UPI ID: <strong>${invoiceData.upiId}</strong></p>
          <p class="inv-note">Thank you for your business! For queries, contact billing@syntrix.in</p>
        </div>

        <div class="inv-summary-card">
          <div class="inv-sum-row">
            <span>Subtotal:</span>
            <span>${cur} ${totals.subtotal.toLocaleString('en-IN')}</span>
          </div>
          ${invoiceData.discount > 0 ? `
            <div class="inv-sum-row inv-discount">
              <span>Discount (${invoiceData.discount}%):</span>
              <span>- ${cur} ${totals.discountAmount.toLocaleString('en-IN')}</span>
            </div>
          ` : ''}
          ${invoiceData.taxRate > 0 && invoiceData.taxType !== 'none' ? `
            <div class="inv-sum-row">
              <span>GST / Tax (${invoiceData.taxRate}%):</span>
              <span>${cur} ${totals.taxAmount.toLocaleString('en-IN')}</span>
            </div>
          ` : ''}
          <div class="inv-sum-row inv-total-row" style="color: ${invoiceData.accentColor}">
            <span>Total:</span>
            <span>${cur} ${totals.grandTotal.toLocaleString('en-IN')}</span>
          </div>
          ${invoiceData.amountPaid > 0 ? `
            <div class="inv-sum-row">
              <span>Amount Paid:</span>
              <span>- ${cur} ${invoiceData.amountPaid.toLocaleString('en-IN')}</span>
            </div>
          ` : ''}
          <div class="inv-sum-row inv-due-row">
            <span>Balance Due:</span>
            <span><strong>${cur} ${totals.balanceDue.toLocaleString('en-IN')}</strong></span>
          </div>
        </div>
      </div>
    `;
  }

  // Print Action
  printBtn?.addEventListener('click', () => {
    window.print();
  });

  // Initial runs
  renderItemInputs();
  renderInvoice();
});
