import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import InvoiceTable from "../components/InvoiceTable";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterData();
  }, [data, search, startDate, endDate]);

  const fetchData = async () => {
    const res = await API.get("/invoice/all");
    setData(res.data);
  };

  const filterData = () => {
    let filtered = data;

    if (search) {
      filtered = filtered.filter(inv =>
        inv.customerName.toLowerCase().includes(search.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
        inv.userId.email.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (startDate) {
      filtered = filtered.filter(inv => new Date(inv.date) >= new Date(startDate));
    }

    if (endDate) {
      filtered = filtered.filter(inv => new Date(inv.date) <= new Date(endDate));
    }

    setFilteredData(filtered);
  };

  const handleDelete = async (id) => {
    await API.delete(`/invoice/${id}`);
    fetchData();
  };

  return (
    <div className="container">
      <Navbar />
      <h2>All Invoices</h2>

      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Search by customer, invoice, or user email"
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

      <InvoiceTable data={filteredData} onDelete={handleDelete} />
    </div>
  );
}