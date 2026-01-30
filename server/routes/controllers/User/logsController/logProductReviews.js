const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logProductReviews = async (productId,review,stars,username,email,retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  
    const fileName = 'logProductReviews.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      // Get the worksheet or create it if it doesn't exist
      let worksheet = workbook.getWorksheet('Visits');
      if (!worksheet) {
        worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'Product Id','Review','Stars','Username','Email']); // Add headers
      }
  
      // Add a new row with visit details
      const newRow = worksheet.addRow();
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = productId;
      newRow.getCell('D').value = review;
      newRow.getCell('E').value = stars;
      newRow.getCell('F').value = username;
      newRow.getCell('G').value = email;
      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('Product Review logged to Excel successfully.');
    } catch (error) {
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'Product Id','Review','Stars','Username','Email']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying product review logging, attempts left: ${retryCount}`);
          await logProductReviews(productId,review,stars,username,email,retryCount = 3, delay = 1000);
        } else {
          console.error('Maximum retry attempts reached. Failed to log product review to Excel.');
        }
      } else if (error.code === 'EBUSY') {
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying product visit logging, attempts left: ${retryCount}`);
          await logProductReviews(productId,review,stars,username,email,retryCount = 3, delay = 1000);
        } else {
          console.error('Maximum retry attempts reached. Failed to log product visit to Excel.');
        }
      } else {
        console.error('Error logging review product  to Excel:', error);
      }
    }
  };

  module.exports = logProductReviews;