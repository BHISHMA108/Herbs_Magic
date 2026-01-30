const fs = require("fs").promises;
const ExcelJS = require("exceljs");
const path = require("path");

const logBlogComment = async (
  blogId,
  blogTitle,
  commenterId,
  commenterName,
  commentText,
  retryCount = 3,
  delay = 1000
) => {
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;

  const fileName = "blogCommentsLog.xlsx";
  let workbook = new ExcelJS.Workbook();
  let worksheet;

  try {
    // Try to check if file exists and has content
    await fs.access(fileName);
    const stats = await fs.stat(fileName);
    if (stats.size === 0) throw new Error("Empty Excel file");

    // Try to read it (may throw if it's corrupted)
    await workbook.xlsx.readFile(fileName);
    worksheet = workbook.getWorksheet("Comments");

    if (!worksheet) {
      worksheet = workbook.addWorksheet("Comments");
      worksheet.addRow([
        "Date",
        "Time",
        "Blog ID",
        "Blog Title",
        "Commenter ID",
        "Name",
        "Comment Text",
      ]);
    }
  } catch (error) {
    console.warn("Excel file missing or invalid. Creating a new one...");

    try {
      await fs.unlink(fileName); // Delete corrupted or empty file if it exists
    } catch (e) {
      // ignore if file doesn't exist
    }

    workbook = new ExcelJS.Workbook();
    worksheet = workbook.addWorksheet("Comments");
    worksheet.addRow([
      "Date",
      "Time",
      "Blog ID",
      "Blog Title",
      "Commenter ID",
      "Name",
      "Comment Text",
    ]);
  }

  // Add new comment row
  const newRow = worksheet.addRow();
  newRow.getCell("A").value = formattedDate;
  newRow.getCell("B").value = formattedTime;
  newRow.getCell("C").value = blogId;
  newRow.getCell("D").value = blogTitle;
  newRow.getCell("E").value = commenterId;
  newRow.getCell("F").value = commenterName;
  newRow.getCell("G").value = commentText;

  try {
    await workbook.xlsx.writeFile(fileName);
    console.log("Blog comment logged to Excel successfully.");
  } catch (err) {
    console.error("Failed to write Excel file:", err);
    if (retryCount > 0) {
      console.log(`Retrying... attempts left: ${retryCount}`);
      await new Promise((res) => setTimeout(res, delay));
      await logBlogComment(
        blogId,
        blogTitle,
        commenterId,
        commenterName,
        commentText,
        retryCount - 1,
        delay
      );
    } else {
      console.error("Max retries reached. Could not log the comment.");
    }
  }
};

module.exports = logBlogComment;