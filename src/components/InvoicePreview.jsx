function InvoicePreview({ invoice }) {
  if (!invoice.client) return null;

  return (
    <div className="card">
      <h3>Invoice #{invoice.invoiceNo}</h3>
      <p><strong>Client:</strong> {invoice.client}</p>
      <p><strong>Date:</strong> {invoice.date}</p>

      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>${item.price}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h4 style={{ textAlign: "right" }}>
        Total: ${invoice.items.reduce((a, b) => a + Number(b.price), 0)}
      </h4>
    </div>
  );
}

export default InvoicePreview;
