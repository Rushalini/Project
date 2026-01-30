import { UseState } from "react";

function InvoiceForm({ setInvoice }) {
  const [client, setClient] = UseState("");
  const [item, setItem] = UseState("");
  const [price, setPrice] = UseState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setInvoice({
      client,
      items: [{ name: item, price }],
      date: new Date().toLocaleDateString(),
      invoiceNo: Math.floor(Math.random() * 100000),
    });
  };

  return (
    <div className="card">
      <h3>Client Details</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Client Name"
          value={client}
          onChange={(e) => setClient(e.target.value)}
        />
        <input
          placeholder="Item Description"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <button type="submit">Generate Invoice</button>
      </form>
    </div>
  );
}

export default InvoiceForm;
