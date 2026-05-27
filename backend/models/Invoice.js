import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
  total: Number,
});

const invoiceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    customerName: String,
    invoiceNumber: String,
    tableNumber: String,
    date: {
      type: Date,
      default: Date.now,
    },
    items: [itemSchema],
    subtotal: Number,
    tax: Number,
    discount: Number,
    totalAmount: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Invoice", invoiceSchema);