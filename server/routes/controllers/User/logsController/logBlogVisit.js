const fs = require('fs').promises;
const ExcelJS = require('exceljs');
const Blog = require("../../../../models/blog");

const logVisitToExcel = async (BlogId, retryCount = 3, delay = 1000) => {
    // Get current date and time
    const currentDate = new Date();
    const day = currentDate.getDate();
const month = currentDate.getMonth() + 1; // Adding 1 because month indexes start from 0
const year = currentDate.getFullYear();

// Format day and month to have leading zeros if necessary
const formattedDay = day < 10 ? `0${day}` : day;
const formattedMonth = month < 10 ? `0${month}` : month;

// Construct the date string in dd/mm/yy format
const formattedDate = `${formattedDay}/${formattedMonth}/${year.toString().slice(-2)}`;

    const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;
    const blog = await Blog.findById(BlogId);
   
    const fileName = 'blogVisits.xlsx';
  
    try {
      // Load the existing workbook
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(fileName);
  
      const worksheet = workbook.getWorksheet('Visits');
      const newRow = worksheet.addRow();  
      newRow.getCell('A').value = formattedDate;
      newRow.getCell('B').value = formattedTime;
      newRow.getCell('C').value = BlogId;
      newRow.getCell('D').value = `Visit to Blog ${blog.title}`;
  
      // Write the updated workbook back to the file
      await workbook.xlsx.writeFile(fileName);
  
      console.log('Visit logged to Excel successfully.');
    } catch (error) {
  
      if (error.message.includes('File not found')) {
        console.log("File doesn't exist. Creating a new one...");
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Visits');
        worksheet.addRow(['Date', 'Time', 'BlogID', 'VisitDetails']); // Add headers
        await workbook.xlsx.writeFile(fileName);
        console.log('New file created successfully.');
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying visit logging, attempts left: ${retryCount}`);
          await logVisitToExcel(BlogId, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log visit to Excel.');
        }
      }else if(error.code=="EBUSY"){
  
        // Retry the visit logging after creating the file
        if (retryCount > 0) {
          console.log(`Retrying visit logging, attempts left: ${retryCount}`);
          await logVisitToExcel(BlogId, retryCount - 1, delay);
        } else {
          console.error('Maximum retry attempts reached. Failed to log visit to Excel.');
        }
  
      } else {
        console.error('Error logging visit to Excel:', error);
      }
    }
  };
  
  module.exports = logVisitToExcel;