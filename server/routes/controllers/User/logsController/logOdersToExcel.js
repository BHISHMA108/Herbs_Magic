// logging  to excel
const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logOdersToExcel = async (email, username, gender, orderId, amount, method, bank, vpa, pincode, item, retryCount = 3, delay = 1000) => {

  console.log("Item", item);
  // Get current date and time
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;

  const fileName = 'orders.xlsx';

  try {
    // Load the existing workbook
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(fileName);

    // Get the worksheet or create it if it doesn't exist
    let worksheet = workbook.getWorksheet('Orders');
    if (!worksheet) {
      worksheet = workbook.addWorksheet('Orders');
      worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Gender', 'Order Id', 'Amount', 'Payment Mode', 'Bank Name (If Applicable)', 'VPA (If Applicable)', 'Pin Code', 'Items']); // Add headers
    }

    // Add a new row with visit details
    const newRow = worksheet.addRow();
    newRow.getCell('A').value = formattedDate;
    newRow.getCell('B').value = formattedTime;
    newRow.getCell('C').value = email;
    newRow.getCell('D').value = username;
    newRow.getCell('E').value = gender;
    newRow.getCell('F').value = orderId;
    newRow.getCell('G').value = amount;
    newRow.getCell('H').value = method;
    newRow.getCell('I').value = bank;
    newRow.getCell('J').value = vpa;
    newRow.getCell('K').value = pincode;
    newRow.getCell('L').value = item;


    // Write the updated workbook back to the file
    await workbook.xlsx.writeFile(fileName);

    console.log('Order logged to Excel successfully.');
  } catch (error) {
    if (error.message.includes('File not found')) {
      console.log("File doesn't exist. Creating a new one...");
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Orders');
      worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Gender', 'Order Id', 'Amount', 'Payment Mode', 'Bank Name (If Applicable)', 'VPA (If Applicable)', 'Pin Code', 'Items']); // Add headers
      await workbook.xlsx.writeFile(fileName);
      console.log('New file created successfully.');

      // Retry the visit logging after creating the file
      if (retryCount > 0) {
        console.log(`Retrying order logging, attempts left: ${retryCount}`);
        await logOdersToExcel(email, username, gender, orderId, amount, method, bank, vpa, pincode, item, retryCount-1, delay = 1000);
      } else {
        console.error('Maximum retry attempts reached. Failed to log order to Excel.');
      }
    } else if (error.code === 'EBUSY') {
      // Retry the visit logging after creating the file
      if (retryCount > 0) {
        console.log(`Retrying order logging, attempts left: ${retryCount}`);
        await logOdersToExcel(email, username, gender, orderId, amount, method, bank, vpa, pincode, item, retryCount -1, delay = 1000);
      } else {
        console.error('Maximum retry attempts reached. Failed to log order to Excel.');
      }
    } else {
      console.error('Error logging order to Excel:', error);
    }
  }
};

module.exports = logOdersToExcel;