import { useState } from "react";
import API from "../services/api";

export default function InvoiceTable({ data, onDelete }) {
  const [searchTerm, setSearchTerm] = useState("");

  const downloadPDF = async (invoiceId, invoiceNumber) => {
    try {
      console.log("Downloading PDF for invoice:", invoiceId);
      const response = await API.get(`/invoice/pdf/${invoiceId}`, {
        responseType: 'blob',
      });
      
      // Create blob URL
      const url = window.URL.createObjectURL(response.data);
      
      // Create temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      alert("PDF downloaded successfully!");
    } catch (error) {
      console.error("PDF download error:", error);
      alert("Failed to download PDF: " + (error.response?.data?.message || error.message));
    }
  };

  // Search logic
  const filteredData = data.filter((inv) => {
    const matchName = inv.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchInvoice = inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchName || matchInvoice;
  });

  const styles = {
    container: { padding: "20px", backgroundColor: "#FEF3C7", borderRadius: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", color: "#451A03", fontFamily: "sans-serif" },
    searchBar: { padding: "12px", width: "100%", marginBottom: "20px", borderRadius: "6px", border: "1px solid #FDE68A", outline: "none", color: "#451A03", boxSizing: "border-box", fontSize: "15px" },
    table: { width: "100%", borderCollapse: "collapse", backgroundColor: "#FFFFFF", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" },
    th: { backgroundColor: "#B45309", color: "#FFFFFF", padding: "15px", textAlign: "left", fontWeight: "bold" },
    td: { padding: "12px 15px", borderBottom: "1px solid #FDE68A", color: "#78350F", fontSize: "14px" },
    btnInfo: { backgroundColor: "#B45309", color: "white", padding: "6px 12px", border: "none", borderRadius: "4px", cursor: "pointer", marginRight: "8px", fontWeight: "bold" },
    btnDanger: { backgroundColor: "#ef4444", color: "white", padding: "6px 12px", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold" },
    emptyRow: { textAlign: "center", padding: "20px", color: "#78350F" }
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="🔍 Search by Customer Name or Invoice Number..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchBar}
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Customer</th>
            <th style={styles.th}>Invoice</th>
            <th style={styles.th}>Table</th>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>User</th>
            <th style={styles.th}>Total</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length === 0 ? (
            <tr>
              <td colSpan="7" style={styles.emptyRow}>No matching invoices found.</td>
            </tr>
          ) : (
            filteredData.map((inv) => (
            <tr key={inv._id}>
              <td style={styles.td}>{inv.customerName}</td>
              <td style={styles.td}>{inv.invoiceNumber}</td>
              <td style={styles.td}>{inv.tableNumber || "N/A"}</td>
              <td style={styles.td}>{new Date(inv.date).toLocaleDateString()}</td>
              <td style={styles.td}>{inv.userId?.email || "Unknown"}</td>
              <td style={styles.td}>Rs. {inv.totalAmount.toFixed(2)}</td>
              <td style={styles.td}>
                <button
                  style={styles.btnInfo}
                  onClick={() => downloadPDF(inv._id, inv.invoiceNumber)}
                >
                  PDF
                </button>
                <button
                  style={styles.btnDanger}
                  onClick={() => onDelete(inv._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          )))}
        </tbody>
      </table>
    </div>
  );
}