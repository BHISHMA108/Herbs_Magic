const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logCouponApplied = async (
  userId,
  couponCode,
  discountAmount,
  finalPrice,
  orderId,
  orderDetails,
  retryCount = 3,
  delay = 1000
) => {
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;

  const fileName = 'couponLog.xlsx';

  let workbook = new ExcelJS.Workbook();
  let worksheet;

  try {
    const stats = await fs.stat(fileName);
    if (stats.size === 0) throw new Error("Empty file"); // prevent reading empty file

    await workbook.xlsx.readFile(fileName);
    worksheet = workbook.getWorksheet('Coupons');

    if (!worksheet) {
      worksheet = workbook.addWorksheet('Coupons');
      worksheet.addRow([
        "Date",
        "Time",
        "User ID",
        "Coupon Code",
        "Discount Amount",
        "Final Price",
        "Order ID",
        "Order Details"
      ]); // Headers
    }

    const newRow = worksheet.addRow();
    newRow.getCell('A').value = formattedDate;
    newRow.getCell('B').value = formattedTime;
    newRow.getCell('C').value = userId;
    newRow.getCell('D').value = couponCode;
    newRow.getCell('E').value = discountAmount;
    newRow.getCell('F').value = finalPrice;
    newRow.getCell('G').value = orderId;
    newRow.getCell("H").value = orderDetails;

    await workbook.xlsx.writeFile(fileName);
    console.log('Coupon application logged to Excel successfully.');
  } catch (error) {
    if (error.message.includes('File not found')) {
      console.log("File doesn't exist. Creating a new one...");
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Coupons');
      worksheet.addRow([
        "Date",
        "Time",
        "User ID",
        "Username",
        "Email",
        "Coupon Code",
        "Discount Amount",
        "Final Price",
        "Order ID"
      ]); // Headers
      await workbook.xlsx.writeFile(fileName);
      console.log('New file created successfully.');

      if (retryCount > 0) {
        console.log(`Retrying coupon logging, attempts left: ${retryCount}`);
        await logCouponApplied(userId, username, email, couponCode, discountAmount, finalPrice, orderId, retryCount - 1, delay);
      } else {
        console.error('Maximum retry attempts reached. Failed to log coupon to Excel.');
      }
    } else if (error.code === 'EBUSY') {
      if (retryCount > 0) {
        console.log(`Retrying coupon logging, attempts left: ${retryCount}`);
        await new Promise(resolve => setTimeout(resolve, delay));
        await logCouponApplied(userId, username, email, couponCode, discountAmount, finalPrice, orderId, retryCount - 1, delay);
      } else {
        console.error('Maximum retry attempts reached. Failed to log coupon to Excel.');
      }
    } else {
      console.error('Error logging coupon to Excel:', error);
    }
  }
};

module.exports = logCouponApplied;