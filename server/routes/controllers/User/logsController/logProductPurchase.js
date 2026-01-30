const fs = require("fs").promises;
const ExcelJS = require("exceljs");

const logPurchaseCompletion = async (
  orderId,
  sale,
  razorpay_order_id,
  razorpay_signature,
  razorpay_payment_id,
  retryCount = 3,
  delay = 1000
) => {
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  const fileName = "purchaseLog.xlsx";

  let workbook = new ExcelJS.Workbook();
  let worksheet;

  try {
    const stats = await fs.stat(fileName);
    if (stats.size === 0) throw new Error("Empty file"); // prevent reading empty file

    await workbook.xlsx.readFile(fileName);
    worksheet = workbook.getWorksheet("Purchases");

    if (!worksheet) {
      worksheet = workbook.addWorksheet("Purchases");
      worksheet.addRow([
        "Date",
        "Time",
        "Order ID",
        "Sale Details",
        "Price",
        "Payment Mode",
        "Razorpay Order Id",
        "Razorpay Payment Id",
        "Razorpay Signature",
      ]);
    }
  } catch (err) {
    console.warn(
      "File not found, empty or invalid. Creating a new workbook..."
    );

    workbook = new ExcelJS.Workbook();
    worksheet = workbook.addWorksheet("Purchases");
    worksheet.addRow([
      "Date",
      "Time",
      "Order ID",
      "Sale Details",
      "Price",
      "Payment Mode",
      "Razorpay Order Id",
      "Razorpay Payment Id",
      "Razorpay Signature",
    ]);
  }

  // Add purchase entry
  const newRow = worksheet.addRow();
  newRow.getCell("A").value = formattedDate;
  newRow.getCell("B").value = formattedTime;
  newRow.getCell("C").value = orderId;
  newRow.getCell("D").value = sale.orderDetails;
  newRow.getCell("E").value = sale.finalTotalPrice;
  newRow.getCell("F").value = sale.paymentMode;
  newRow.getCell("G").value = razorpay_order_id;
  newRow.getCell("H").value = razorpay_payment_id;
  newRow.getCell("I").value = razorpay_signature;

  try {
    await workbook.xlsx.writeFile(fileName);
    console.log("Purchase completion logged to Excel successfully.");
  } catch (writeErr) {
    console.error("Failed to write to Excel file:", writeErr);
  }
};

module.exports = logPurchaseCompletion;