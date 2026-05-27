import API from "../services/api";

export default function InvoiceCard({ invoice }) {
  const downloadPDF = async () => {
    try {
      console.log("Downloading PDF for invoice:", invoice._id);
      const response = await API.get(`/invoice/pdf/${invoice._id}`, {
        responseType: 'blob',
      });
      
      // Create blob URL
      const url = window.URL.createObjectURL(response.data);
      
      // Create temporary link and trigger download
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice-${invoice.invoiceNumber}.pdf`;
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

  const styles = {
    card: {
      backgroundColor: "#FFFFFF",
      border: "1px solid #FDE68A",         // accent
      borderTop: "6px solid #B45309",      // primary
      borderRadius: "8px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
      padding: "20px",
      marginTop: "15px",
      color: "#451A03",                    // text
      fontFamily: "sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      borderBottom: "1px solid #FDE68A",
      paddingBottom: "10px",
      marginBottom: "10px",
    },
    title: { margin: 0, color: "#B45309" },
    subText: { color: "#78350F", margin: "4px 0", fontSize: "14px" },
    itemRow: {
      display: "flex",
      justifyContent: "space-between",
      padding: "8px 0",
      borderBottom: "1px dashed #FDE68A",
      fontSize: "14px",
      color: "#78350F",
    },
    totalSection: {
      marginTop: "15px",
      paddingTop: "10px",
      borderTop: "2px solid #FDE68A",
      textAlign: "right",
    },
    btn: {
      backgroundColor: "#B45309",
      color: "white",
      padding: "10px 16px",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      width: "100%",
      marginTop: "15px",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div>
          <h3 style={styles.title}>{invoice.customerName}</h3>
          <p style={styles.subText}>Table: {invoice.tableNumber || "N/A"}</p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ ...styles.subText, fontWeight: "bold" }}>#{invoice.invoiceNumber}</p>
          <p style={styles.subText}>{new Date(invoice.date).toLocaleDateString()}</p>
        </div>
      </div>

      <div>
        {invoice.items.map((item, i) => (
          <div key={i} style={styles.itemRow}>
            <span>{item.name} × {item.quantity}</span>
            <span>Rs. {item.total.toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div style={styles.totalSection}>
        <p style={styles.subText}>Subtotal: Rs. {invoice.subtotal.toFixed(2)}</p>
        <p style={styles.subText}>Tax: Rs. {invoice.tax.toFixed(2)}</p>
        <p style={styles.subText}>Discount: Rs. {invoice.discount.toFixed(2)}</p>
        <h4 style={{ color: "#B45309", marginTop: "5px", marginBottom: 0 }}>
          Total: Rs. {invoice.totalAmount.toFixed(2)}
        </h4>
      </div>

      <button onClick={downloadPDF} style={styles.btn}>
        Download PDF
      </button>
    </div>
  );
}