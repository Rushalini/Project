import React, { useState } from 'react';

// Icon components
const Plus = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const Trash2 = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const Download = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const Send = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const Receipt = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"></path>
    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
    <path d="M12 18V6"></path>
  </svg>
);

export default function InvoiceGenerator() {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: '',
    from: {
      name: '',
      email: '',
      address: '',
      city: '',
      country: ''
    },
    to: {
      name: '',
      email: '',
      address: '',
      city: '',
      country: ''
    },
    items: [
      { description: '', quantity: 1, rate: 0 }
    ],
    notes: '',
    terms: ''
  });

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: '', quantity: 1, rate: 0 }]
    });
  };

  const removeItem = (index) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index][field] = field === 'description' ? value : parseFloat(value) || 0;
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const updateField = (section, field, value) => {
    if (section) {
      setInvoiceData({
        ...invoiceData,
        [section]: { ...invoiceData[section], [field]: value }
      });
    } else {
      setInvoiceData({ ...invoiceData, [field]: value });
    }
  };

  const calculateSubtotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.rate), 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const handleDownload = () => {
    window.print();
  };

  const handleSendInvoice = () => {
    const subject = `Invoice ${invoiceData.invoiceNumber}`;
    const body = `Hello ${invoiceData.to.name},

Please find attached invoice ${invoiceData.invoiceNumber} dated ${invoiceData.date}.

Amount Due: ${formatCurrency(calculateTotal())}
${invoiceData.dueDate ? `Due Date: ${invoiceData.dueDate}` : ''}

${invoiceData.notes ? `Notes: ${invoiceData.notes}` : ''}

Best regards,
${invoiceData.from.name}`;

    const mailtoLink = `mailto:${invoiceData.to.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const generateReceipt = () => {
    const receiptWindow = window.open('', '_blank');
    const receiptHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${invoiceData.invoiceNumber}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600;9..144,700&family=Inter:wght@300;400;500;600&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Inter', sans-serif;
            padding: 40px;
            background: #f5f5f5;
          }
          
          .receipt-container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border: 2px dashed #333;
            padding: 40px;
          }
          
          .receipt-header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          
          .receipt-title {
            font-family: 'Fraunces', serif;
            font-size: 36px;
            font-weight: 700;
            margin-bottom: 10px;
          }
          
          .receipt-number {
            font-size: 14px;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .receipt-section {
            margin-bottom: 25px;
          }
          
          .section-title {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            font-weight: 600;
            color: #999;
            margin-bottom: 10px;
          }
          
          .section-content {
            font-size: 14px;
            line-height: 1.6;
          }
          
          .items-list {
            margin: 20px 0;
          }
          
          .item {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px dashed #ddd;
          }
          
          .item-desc {
            flex: 1;
          }
          
          .item-qty {
            color: #666;
            margin: 0 15px;
          }
          
          .item-amount {
            font-weight: 600;
            min-width: 80px;
            text-align: right;
          }
          
          .totals {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 2px solid #333;
          }
          
          .total-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            font-size: 14px;
          }
          
          .total-row.grand-total {
            font-family: 'Fraunces', serif;
            font-size: 24px;
            font-weight: 700;
            margin-top: 10px;
            padding-top: 15px;
            border-top: 2px solid #333;
          }
          
          .receipt-footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px dashed #333;
            text-align: center;
            font-size: 12px;
            color: #666;
          }
          
          .paid-stamp {
            display: inline-block;
            border: 3px solid #22c55e;
            color: #22c55e;
            padding: 10px 30px;
            font-size: 24px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            transform: rotate(-5deg);
            margin: 20px 0;
          }
          
          @media print {
            body {
              background: white;
              padding: 0;
            }
            .receipt-container {
              border: 2px dashed #333;
            }
          }
        </style>
      </head>
      <body>
        <div class="receipt-container">
          <div class="receipt-header">
            <div class="receipt-title">RECEIPT</div>
            <div class="receipt-number">Receipt #${invoiceData.invoiceNumber}</div>
            <div class="paid-stamp">PAID</div>
          </div>
          
          <div class="receipt-section">
            <div class="section-title">Date</div>
            <div class="section-content">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
          
          <div class="receipt-section">
            <div class="section-title">Received From</div>
            <div class="section-content">
              <strong>${invoiceData.to.name}</strong><br>
              ${invoiceData.to.email}<br>
              ${invoiceData.to.address}${invoiceData.to.address ? '<br>' : ''}
              ${invoiceData.to.city}${invoiceData.to.city ? '<br>' : ''}
              ${invoiceData.to.country}
            </div>
          </div>
          
          <div class="receipt-section">
            <div class="section-title">Received By</div>
            <div class="section-content">
              <strong>${invoiceData.from.name}</strong><br>
              ${invoiceData.from.email}<br>
              ${invoiceData.from.address}${invoiceData.from.address ? '<br>' : ''}
              ${invoiceData.from.city}${invoiceData.from.city ? '<br>' : ''}
              ${invoiceData.from.country}
            </div>
          </div>
          
          <div class="items-list">
            <div class="section-title">Items</div>
            ${invoiceData.items.map(item => `
              <div class="item">
                <div class="item-desc">${item.description}</div>
                <div class="item-qty">× ${item.quantity}</div>
                <div class="item-amount">${formatCurrency(item.quantity * item.rate)}</div>
              </div>
            `).join('')}
          </div>
          
          <div class="totals">
            <div class="total-row">
              <span>Subtotal</span>
              <span>${formatCurrency(calculateSubtotal())}</span>
            </div>
            <div class="total-row grand-total">
              <span>Total Paid</span>
              <span>${formatCurrency(calculateTotal())}</span>
            </div>
          </div>
          
          ${invoiceData.notes ? `
            <div class="receipt-section" style="margin-top: 30px;">
              <div class="section-title">Notes</div>
              <div class="section-content">${invoiceData.notes}</div>
            </div>
          ` : ''}
          
          <div class="receipt-footer">
            Thank you for your business!<br>
            This receipt confirms payment in full.
          </div>
        </div>
        
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 500);
          };
        </script>
      </body>
      </html>
    `;
    
    receiptWindow.document.write(receiptHTML);
    receiptWindow.document.close();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f1ed 0%, #e8e3dc 100%)',
      padding: '40px 20px',
      fontFamily: '"Fraunces", serif'
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600;9..144,700&family=Inter:wght@300;400;500;600&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .invoice-container {
          max-width: 900px;
          margin: 0 auto;
          background: white;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
          border-radius: 2px;
          overflow: hidden;
        }
        
        .invoice-header {
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
          padding: 50px;
          position: relative;
          overflow: hidden;
        }
        
        .invoice-header::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
          pointer-events: none;
        }
        
        .invoice-title {
          font-size: 48px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
          font-family: 'Fraunces', serif;
        }
        
        .invoice-meta {
          display: flex;
          gap: 30px;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          opacity: 0.9;
          margin-top: 20px;
        }
        
        .invoice-body {
          padding: 50px;
        }
        
        .section {
          margin-bottom: 40px;
        }
        
        .section-title {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 600;
          color: #666;
          margin-bottom: 16px;
          font-family: 'Inter', sans-serif;
        }
        
        .party-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-bottom: 50px;
        }
        
        .party {
          border-left: 3px solid #1a1a1a;
          padding-left: 20px;
        }
        
        .input-group {
          margin-bottom: 16px;
        }
        
        .input-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #999;
          margin-bottom: 6px;
          display: block;
          font-family: 'Inter', sans-serif;
          font-weight: 500;
        }
        
        .input-field {
          width: 100%;
          padding: 12px 0;
          border: none;
          border-bottom: 2px solid #e0e0e0;
          font-size: 15px;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s;
          background: transparent;
        }
        
        .input-field:focus {
          outline: none;
          border-bottom-color: #1a1a1a;
        }
        
        .items-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
        }
        
        .items-table thead th {
          text-align: left;
          padding: 16px 12px;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #999;
          font-weight: 600;
          border-bottom: 2px solid #1a1a1a;
          font-family: 'Inter', sans-serif;
        }
        
        .items-table tbody td {
          padding: 20px 12px;
          border-bottom: 1px solid #f0f0f0;
          font-family: 'Inter', sans-serif;
        }
        
        .items-table input {
          width: 100%;
          padding: 8px;
          border: 1px solid #e0e0e0;
          border-radius: 4px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s;
        }
        
        .items-table input:focus {
          outline: none;
          border-color: #1a1a1a;
        }
        
        .btn {
          padding: 12px 24px;
          border: none;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
          font-family: 'Inter', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .btn-primary {
          background: #1a1a1a;
          color: white;
        }
        
        .btn-primary:hover {
          background: #000;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .btn-secondary {
          background: white;
          color: #1a1a1a;
          border: 2px solid #1a1a1a;
        }
        
        .btn-secondary:hover {
          background: #1a1a1a;
          color: white;
        }
        
        .btn-danger {
          background: transparent;
          color: #dc2626;
          border: none;
          padding: 8px;
        }
        
        .btn-danger:hover {
          background: #fee;
        }
        
        .totals-section {
          display: flex;
          justify-content: flex-end;
          margin-top: 40px;
        }
        
        .totals {
          min-width: 300px;
          border-top: 2px solid #1a1a1a;
          padding-top: 20px;
        }
        
        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          font-family: 'Inter', sans-serif;
        }
        
        .total-row.grand-total {
          border-top: 2px solid #1a1a1a;
          margin-top: 12px;
          padding-top: 16px;
          font-size: 24px;
          font-weight: 700;
          font-family: 'Fraunces', serif;
        }
        
        .textarea-field {
          width: 100%;
          padding: 12px;
          border: 2px solid #e0e0e0;
          border-radius: 4px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          min-height: 100px;
          resize: vertical;
          transition: border-color 0.3s;
        }
        
        .textarea-field:focus {
          outline: none;
          border-color: #1a1a1a;
        }
        
        .actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          padding: 40px 50px;
          background: #fafafa;
          border-top: 1px solid #e0e0e0;
        }
        
        @media print {
          body {
            background: white;
          }
          .invoice-container {
            box-shadow: none;
          }
          .actions {
            display: none;
          }
          .btn-danger {
            display: none;
          }
          .input-field, .textarea-field, .items-table input {
            border: none;
            border-bottom: none;
          }
        }
        
        @media (max-width: 768px) {
          .party-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .invoice-header, .invoice-body {
            padding: 30px;
          }
          
          .invoice-title {
            font-size: 36px;
          }
          
          .items-table {
            font-size: 13px;
          }
          
          .items-table thead th,
          .items-table tbody td {
            padding: 12px 8px;
          }
        }
      `}</style>
      
      <div className="invoice-container">
        <div className="invoice-header">
          <div className="invoice-title">Invoice</div>
          <div className="invoice-meta">
            <div>
              <div className="input-group">
                <label className="input-label">Invoice Number</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.invoiceNumber}
                  onChange={(e) => updateField(null, 'invoiceNumber', e.target.value)}
                  style={{ color: 'white', borderBottomColor: 'rgba(255,255,255,0.3)' }}
                />
              </div>
            </div>
            <div>
              <div className="input-group">
                <label className="input-label">Date</label>
                <input
                  type="date"
                  className="input-field"
                  value={invoiceData.date}
                  onChange={(e) => updateField(null, 'date', e.target.value)}
                  style={{ color: 'white', borderBottomColor: 'rgba(255,255,255,0.3)' }}
                />
              </div>
            </div>
            <div>
              <div className="input-group">
                <label className="input-label">Due Date</label>
                <input
                  type="date"
                  className="input-field"
                  value={invoiceData.dueDate}
                  onChange={(e) => updateField(null, 'dueDate', e.target.value)}
                  style={{ color: 'white', borderBottomColor: 'rgba(255,255,255,0.3)' }}
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="invoice-body">
          <div className="party-grid">
            <div className="party">
              <div className="section-title">From</div>
              <div className="input-group">
                <label className="input-label">Name</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.from.name}
                  onChange={(e) => updateField('from', 'name', e.target.value)}
                  placeholder="Your Business Name"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  className="input-field"
                  value={invoiceData.from.email}
                  onChange={(e) => updateField('from', 'email', e.target.value)}
                  placeholder="email@business.com"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Address</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.from.address}
                  onChange={(e) => updateField('from', 'address', e.target.value)}
                  placeholder="Street Address"
                />
              </div>
              <div className="input-group">
                <label className="input-label">City</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.from.city}
                  onChange={(e) => updateField('from', 'city', e.target.value)}
                  placeholder="City, State ZIP"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Country</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.from.country}
                  onChange={(e) => updateField('from', 'country', e.target.value)}
                  placeholder="Country"
                />
              </div>
            </div>
            
            <div className="party">
              <div className="section-title">Bill To</div>
              <div className="input-group">
                <label className="input-label">Name</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.to.name}
                  onChange={(e) => updateField('to', 'name', e.target.value)}
                  placeholder="Client Name"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  className="input-field"
                  value={invoiceData.to.email}
                  onChange={(e) => updateField('to', 'email', e.target.value)}
                  placeholder="client@email.com"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Address</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.to.address}
                  onChange={(e) => updateField('to', 'address', e.target.value)}
                  placeholder="Street Address"
                />
              </div>
              <div className="input-group">
                <label className="input-label">City</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.to.city}
                  onChange={(e) => updateField('to', 'city', e.target.value)}
                  placeholder="City, State ZIP"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Country</label>
                <input
                  type="text"
                  className="input-field"
                  value={invoiceData.to.country}
                  onChange={(e) => updateField('to', 'country', e.target.value)}
                  placeholder="Country"
                />
              </div>
            </div>
          </div>
          
          <div className="section">
            <div className="section-title">Items</div>
            <table className="items-table">
              <thead>
                <tr>
                  <th style={{ width: '50%' }}>Description</th>
                  <th style={{ width: '15%' }}>Quantity</th>
                  <th style={{ width: '20%' }}>Rate</th>
                  <th style={{ width: '15%', textAlign: 'right' }}>Amount</th>
                  <th style={{ width: '5%' }}></th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(index, 'description', e.target.value)}
                        placeholder="Item description"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                        min="0"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={item.rate}
                        onChange={(e) => updateItem(index, 'rate', e.target.value)}
                        min="0"
                        step="0.01"
                      />
                    </td>
                    <td style={{ textAlign: 'right', fontWeight: '600' }}>
                      {formatCurrency(item.quantity * item.rate)}
                    </td>
                    <td>
                      {invoiceData.items.length > 1 && (
                        <button
                          className="btn btn-danger"
                          onClick={() => removeItem(index)}
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <button className="btn btn-secondary" onClick={addItem}>
              <Plus size={16} />
              Add Item
            </button>
          </div>
          
          <div className="totals-section">
            <div className="totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span style={{ fontWeight: '600' }}>{formatCurrency(calculateSubtotal())}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total</span>
                <span>{formatCurrency(calculateTotal())}</span>
              </div>
            </div>
          </div>
          
          <div className="section" style={{ marginTop: '50px' }}>
            <div className="section-title">Notes</div>
            <textarea
              className="textarea-field"
              value={invoiceData.notes}
              onChange={(e) => updateField(null, 'notes', e.target.value)}
              placeholder="Additional notes or payment instructions..."
            />
          </div>
          
          <div className="section">
            <div className="section-title">Terms & Conditions</div>
            <textarea
              className="textarea-field"
              value={invoiceData.terms}
              onChange={(e) => updateField(null, 'terms', e.target.value)}
              placeholder="Payment terms, late fees, etc..."
            />
          </div>
        </div>
        
        <div className="actions">
          <button className="btn btn-primary" onClick={handleDownload}>
            <Download size={18} />
            Download PDF
          </button>
          <button className="btn btn-secondary" onClick={handleSendInvoice}>
            <Send size={18} />
            Send Invoice
          </button>
          <button className="btn btn-secondary" onClick={generateReceipt}>
            <Receipt size={18} />
            Generate Receipt
          </button>
        </div>
      </div>
    </div>
  );
}
