import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import InvoiceCard from "../components/InvoiceCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchInvoices();
  }, []);

  useEffect(() => {
    filterInvoices();
  }, [invoices, search, startDate, endDate]);

  const fetchInvoices = async () => {
    try {
      const res = await API.get("/invoice/my");
      setInvoices(res.data);
    } catch (error) {
      console.error(error);
      alert("❌ Failed to load invoices");
    } finally {
      setLoading(false);
    }
  };

  const filterInvoices = () => {
    let filtered = invoices;

    if (search) {
      filtered = filtered.filter(inv =>
        inv.customerName.toLowerCase().includes(search.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (startDate) {
      filtered = filtered.filter(inv => new Date(inv.date) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter(inv => new Date(inv.date) <= new Date(endDate));
    }

    setFilteredInvoices(filtered);
  };

  return (
    <div className="container">
      <Navbar />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>My Invoices</h2>

        <button onClick={() => navigate("/create")}>
          + Create Invoice
        </button>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Search by customer or invoice number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="date"
          placeholder="Start Date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={{ marginRight: "10px" }}
        />
        <input
          type="date"
          placeholder="End Date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredInvoices.length === 0 ? (
        <p>No invoices found</p>
      ) : (
        filteredInvoices.map((inv) => (
          <InvoiceCard key={inv._id} invoice={inv} />
        ))
      )}
    </div>
  );
}