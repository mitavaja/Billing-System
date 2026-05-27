let counter = 1;

export const generateInvoiceNumber = () => {
  const year = new Date().getFullYear();
  return `INV-${year}-${String(counter++).padStart(4, "0")}`;
};