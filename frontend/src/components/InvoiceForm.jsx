import { useState } from "react";

export default function InvoiceForm({ onSubmit }) {
  const [customerName, setCustomerName] = useState("");
  const [tableNumber, setTableNumber] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [tax, setTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [items, setItems] = useState([
    { name: "", price: "", quantity: "" },
  ]);

  const addItem = () => {
    setItems([...items, { name: "", price: "", quantity: "" }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const handleSubmit = () => {
    if (!customerName) return alert("Enter customer name");
    onSubmit({ customerName, tableNumber, date, items, tax: parseFloat(tax), discount: parseFloat(discount) });
  };

  return (
    <div className="card">
      <h2>Create Invoice</h2>

      <input
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        placeholder="Table Number"
        value={tableNumber}
        onChange={(e) => setTableNumber(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="number"
        placeholder="Tax %"
        value={tax}
        onChange={(e) => setTax(e.target.value)}
      />

      <input
        type="number"
        placeholder="Discount %"
        value={discount}
        onChange={(e) => setDiscount(e.target.value)}
      />

      {items.map((item, i) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <input
            placeholder="Product"
            value={item.name}
            onChange={(e) => handleChange(i, "name", e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={item.price}
            onChange={(e) => handleChange(i, "price", e.target.value)}
          />
          <input
            type="number"
            placeholder="Qty"
            value={item.quantity}
            onChange={(e) => handleChange(i, "quantity", e.target.value)}
          />
        </div>
      ))}

      <button onClick={addItem}>+ Add Item</button>
      <button onClick={handleSubmit}>Save Invoice</button>
    </div>
  );
}