import express from "express";
import {
  createInvoice,
  getMyInvoices,
  getAllInvoices,
  deleteInvoice,
  generatePDF,
} from "../controllers/invoiceController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// USER
router.post("/create", authMiddleware, createInvoice);
router.get("/my", authMiddleware, getMyInvoices);
router.get("/pdf/:id", authMiddleware, generatePDF);

// ADMIN
router.get("/all", authMiddleware, adminMiddleware, getAllInvoices);
router.delete("/:id", authMiddleware, adminMiddleware, deleteInvoice);

export default router;