import Invoice from "../models/Invoice.js";
import { generateInvoiceNumber } from "../utils/generateInvoiceNumber.js";
import PDFDocument from "pdfkit";


// ✅ CREATE INVOICE
export const createInvoice = async (req, res) => {
  try {
    const { customerName, tableNumber, date, items, tax = 0, discount = 0 } = req.body;

    if (!customerName || !items || items.length === 0) {
      return res.status(400).json({ message: "Invalid data" });
    }

    // Calculate totals
    let subtotal = 0;

    const formattedItems = items.map((item) => {
      const total = item.price * item.quantity;
      subtotal += total;

      return {
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        total,
      };
    });

    const taxAmount = (subtotal * tax) / 100;
    const discountAmount = (subtotal * discount) / 100;
    const totalAmount = subtotal + taxAmount - discountAmount;

    const invoice = new Invoice({
      userId: req.user.id,
      customerName,
      invoiceNumber: generateInvoiceNumber(),
      tableNumber,
      date: date ? new Date(date) : new Date(),
      items: formattedItems,
      subtotal,
      tax: taxAmount,
      discount: discountAmount,
      totalAmount,
    });

    await invoice.save();

    res.status(201).json({
      message: "Invoice created",
      invoice,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// ✅ GET MY INVOICES (User)
export const getMyInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(invoices);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// ✅ GET ALL INVOICES (Admin)
export const getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()
      .populate("userId", "email")
      .sort({ createdAt: -1 });

    res.json(invoices);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};



// ✅ GENERATE PDF
export const generatePDF = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id).populate("userId", "email");

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    // Create PDF in memory (buffer)
    const doc = new PDFDocument({ size: 'A4', margin: 40 });
    const fileName = `invoice-${invoice.invoiceNumber}.pdf`;
    
    // Set response headers for file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

    // Pipe PDF document directly to response
    doc.pipe(res);

    // Color scheme - Light Yellow Theme
    const colors = {
      primary: '#B45309',      // Dark Amber
      secondary: '#FEF3C7',    // Light Yellow
      text: '#451A03',         // Dark Brown
      subText: '#78350F',      // Medium Brown
      accent: '#FDE68A',       // Border Yellow
    };

    // Modern Header Accent Line
    doc.rect(0, 0, doc.page.width, 8).fill(colors.primary);
    
    // Company Logo/Title
    doc.fontSize(20).font('Helvetica-Bold').fillColor(colors.text).text('Dashlani Technology Pvt. Ltd.', 50, 40);
    doc.fontSize(10).font('Helvetica').fillColor(colors.subText).text('Premium Invoice System', 50, 65);
    
    // Top Right Info
    doc.fontSize(10).fillColor(colors.text).text(`Invoice #: ${invoice.invoiceNumber}`, 350, 45, { align: 'right' });
    doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 350, 60, { align: 'right' });
    
    // Divider
    doc.moveTo(50, 90).lineTo(doc.page.width - 50, 90).stroke(colors.accent);
    
    // Customer Information
    doc.fillColor(colors.text).fontSize(12).font('Helvetica-Bold').text('Billed To:', 50, 110);
    doc.fontSize(10).font('Helvetica').text(`Customer Name: ${invoice.customerName}`, 50, 130);
    doc.text(`Table Number: ${invoice.tableNumber || 'N/A'}`, 50, 145);
    doc.text(`Served By: ${invoice.userId.email}`, 50, 160);

    // Items Table Header
    doc.rect(50, 200, doc.page.width - 100, 25).fill(colors.primary);
    doc.fontSize(10).font('Helvetica-Bold').fillColor('white');
    
    doc.text('Item Description', 60, 208);
    doc.text('Qty', 280, 208, { width: 50, align: 'center' });
    doc.text('Price', 360, 208, { width: 60, align: 'right' });
    doc.text('Total', 440, 208, { width: 60, align: 'right' });

    // Items rows
    let yPosition = 235;
    doc.fontSize(10).font('Helvetica');
    
    invoice.items.forEach((item, index) => {
      if (index % 2 === 0) {
        doc.rect(50, yPosition - 5, doc.page.width - 100, 25).fill(colors.secondary);
      }
      doc.fillColor(colors.text);
      doc.text(`${item.name}`, 60, yPosition);
      doc.text(`${item.quantity}`, 280, yPosition, { width: 50, align: 'center' });
      doc.text(`Rs. ${item.price.toFixed(2)}`, 360, yPosition, { width: 60, align: 'right' });
      doc.text(`Rs. ${item.total.toFixed(2)}`, 440, yPosition, { width: 60, align: 'right' });
      yPosition += 25;
    });

    // Summary Section
    const summaryY = yPosition + 15;
    doc.moveTo(300, summaryY).lineTo(doc.page.width - 50, summaryY).stroke(colors.accent);

    yPosition = summaryY + 15;
    
    // Subtotal
    doc.fontSize(10).font('Helvetica-Bold').fillColor(colors.text);
    doc.text('Subtotal:', 300, yPosition);
    doc.text(`Rs. ${invoice.subtotal.toFixed(2)}`, 400, yPosition, { width: 100, align: 'right' });

    yPosition += 20;

    // Tax
    doc.font('Helvetica').fillColor(colors.subText);
    const taxPercentage = invoice.tax > 0 ? ((invoice.tax / invoice.subtotal) * 100).toFixed(0) : '0';
    doc.text(`Tax (${taxPercentage}%):`, 300, yPosition);
    doc.text(`Rs. ${invoice.tax.toFixed(2)}`, 400, yPosition, { width: 100, align: 'right' });

    yPosition += 20;

    // Discount
    doc.text('Discount:', 300, yPosition);
    doc.text(`- Rs. ${invoice.discount.toFixed(2)}`, 400, yPosition, { width: 100, align: 'right' });

    yPosition += 20;

    // Total Background & Line
    doc.rect(300, yPosition - 5, 245, 30).fill(colors.secondary);

    // Total Amount
    doc.fontSize(12).font('Helvetica-Bold').fillColor(colors.primary);
    doc.text('TOTAL:', 310, yPosition + 4);
    doc.text(`Rs. ${invoice.totalAmount.toFixed(2)}`, 400, yPosition + 4, { width: 90, align: 'right' });

    // Footer
    const footerY = doc.page.height - 50;
    doc.moveTo(50, footerY).lineTo(doc.page.width - 50, footerY).stroke(colors.accent);
    
    doc.fontSize(9).font('Helvetica').fillColor(colors.subText);
    doc.text('Thank you for your business!', 50, footerY + 15, { align: 'center' });
    doc.text('Dashlani Technology Pvt. Ltd. | For inquiries, contact: info@dashlani.com', 50, footerY + 30, { align: 'center' });

    // Finalize PDF
    doc.end();

  } catch (error) {
    console.error("PDF Generation Error:", error);
    res.status(500).json({ message: "Failed to generate PDF" });
  }
};



// ✅ DELETE INVOICE (Admin)
export const deleteInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    await invoice.deleteOne();

    res.json({ message: "Invoice deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};