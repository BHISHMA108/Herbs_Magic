const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logCoinsClaimedToExcel = async (email, username,coinsType, coins,reason, retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  
    const fileName = 'coinsClaimedLog.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      // Get the worksheet or create it if it doesn't exist
      let worksheet = workbook.getWorksheet('Coins');
      if (!worksheet) {
        worksheet = workbook.addWorksheet('Coins');
        worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Coins Clamied','Reason','Coins Type']); // Add headers
      }
  
      // Add a new row with visit details
      const newRow = worksheet.addRow();
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = email;
      newRow.getCell('D').value = username;
      newRow.getCell('E').value = coins;
      newRow.getCell('F').value = reason;
      newRow.getCell('G').value = coinsType;

      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('Coins Claimed logged to Excel successfully.');
    } catch (error) {
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Coins');
        worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Coins Clamied','Reason','Coins Type']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying login logging, attempts left: ${retryCount}`);
          await logCoinsClaimedToExcel (email, username,coinsType, coins,reason, retryCount = 3, delay = 1000);
        } else {
          console.error('Maximum retry attempts reached. Failed to log coins claimed to Excel.');
        }
      } else if (error.code === 'EBUSY') {
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying coins claimed logging, attempts left: ${retryCount}`);
          await logCoinsClaimedToExcel (email, username,coinsType, coins,reason, retryCount = 3, delay = 1000);
        } else {
          console.error('Maximum retry attempts reached. Failed to log coins claimed to Excel.');
        }
      } else {
        console.error('Error logging coins claimed to Excel:', error);
      }
    }
  };

  module.exports = logCoinsClaimedToExcel;