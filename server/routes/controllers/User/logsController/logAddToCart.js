

const fs = require('fs').promises;
const ExcelJS = require('exceljs');

const logAddToCart = async (productId,productName, username, email, retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const formattedDate = `${currentDate.getDate()}-${currentDate.getMonth() + 1}-${currentDate.getFullYear()}`;
    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
  
    const fileName = 'AddToCartLog.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      const worksheet = workbook.getWorksheet('AddToCartLog');
      const newRow = worksheet.addRow();
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = productId;
      newRow.getCell('D').value = productName;
      newRow.getCell('E').value = username;
      newRow.getCell('F').value = email;
  
      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('AddToCartLog logged to Excel successfully.');
    } catch (error) {
  
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('AddToCartLog');
        worksheet.addRow(['Date', 'Time', 'Product Id','productName', 'UserName','Email']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying addtocart logging, attempts left: ${retryCount}`);
          await logAddToCart(productId,productName,username,email, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log AddToCart to Excel.');
        }
      }else if(error.code=="EBUSY"){
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying addtocart logging, attempts left: ${retryCount}`);
          await logAddToCart(productId,productName,username,email, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log visit to Excel.');
        }
  
      } else {
        console.error('Error logging addtocart to Excel:', error);
      }
    }
  };

  module.exports = logAddToCart;