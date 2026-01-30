const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logSearchedProduct = async (productId,productName, username, email, retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  
    const fileName = 'SearchedLog.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      const worksheet = workbook.getWorksheet('Visits');
      const newRow = worksheet.addRow();
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = productId;
      newRow.getCell('D').value =productName;
      newRow.getCell('E').value = username;
      newRow.getCell('F').value = email;
  
      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('SeacrhedProduct logged to Excel successfully.');
    } catch (error) {
  
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'Product Id','productName', 'Username','Email']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying searched product logging, attempts left: ${retryCount}`);
          await logSearchedProduct(productId,productName,username,email, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log SeacrhedProduct to Excel.');
        }
      }else if(error.code=="EBUSY"){
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying Searched Product logging, attempts left: ${retryCount}`);
          await logSearchedProduct(productId,productName,username,email, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log visit to Excel.');
        }
  
      } else {
        console.error('Error logging Searched Product to Excel:', error);
      }
    }
  };

module.exports= logSearchedProduct;