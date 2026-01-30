const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logRegistrationToExcel = async (email, username, gender, retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  
    const fileName = 'registrationLogs.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      // Get the worksheet or create it if it doesn't exist
      let worksheet = workbook.getWorksheet('Visits');
      if (!worksheet) {
        worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Gender']); // Add headers
      }
  
      // Add a new row with visit details
      const newRow = worksheet.addRow();
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = email;
      newRow.getCell('D').value = username;
      newRow.getCell('E').value = gender;
  
      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('Registration logged to Excel successfully.');
    } catch (error) {
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'Email', 'Username', 'Gender']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying login logging, attempts left: ${retryCount}`);
          await logRegistrationToExcel(email, username, gender, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log visit to Excel.');
        }
      } else if (error.code === 'EBUSY') {
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying registration logging, attempts left: ${retryCount}`);
          await logRegistrationToExcel(email, username, gender, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log registration to Excel.');
        }
      } else {
        console.error('Error logging registration to Excel:', error);
      }
    }
  };

  module.exports = logRegistrationToExcel;