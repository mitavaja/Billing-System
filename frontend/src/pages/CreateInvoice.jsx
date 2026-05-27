import Navbar from "../components/Navbar";
import InvoiceForm from "../components/InvoiceForm";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function CreateInvoice() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await API.post("/invoice/create", data);

      alert("✅ Invoice Created Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("❌ Failed to create invoice");
    }
  };

  return (
    <div className="container">
      <Navbar />
      <InvoiceForm onSubmit={handleSubmit} />
    </div>
  );
}