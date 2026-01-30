const fs = require("fs").promises;
const ExcelJS = require("exceljs");

const logWebRequest = async (
  req,
  res,
  statusCode,
  retryCount = 3,
  delay = 1000
) => {
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`;

  const fileName = "webServerLogs.xlsx";
  let workbook = new ExcelJS.Workbook();
  let worksheet;

  try {
    try {
      const stats = await fs.stat(fileName);
      if (stats.size === 0) throw new Error("Empty file");

      await workbook.xlsx.readFile(fileName);
      worksheet = workbook.getWorksheet("Logs");

      if (!worksheet) {
        worksheet = workbook.addWorksheet("Logs");
        worksheet.addRow([
          "Date",
          "Time",
          "IP Address",
          "Method",
          "URL",
          "Status Code",
          "User Agent",
        ]);
      }
    } catch (err) {
      if (err.code === "ENOENT" || err.message.includes("Empty file")) {
        worksheet = workbook.addWorksheet("Logs");
        worksheet.addRow([
          "Date",
          "Time",
          "IP Address",
          "Method",
          "URL",
          "Status Code",
          "User Agent",
        ]);
      } else {
        throw err;
      }
    }

    worksheet.addRow([
      formattedDate,
      formattedTime,
      req.ip,
      req.method,
      req.originalUrl,
      statusCode,
      req.headers["user-agent"],
    ]);

    await workbook.xlsx.writeFile(fileName);
    console.log("Web request logged to Excel successfully.");
  } catch (error) {
    if (retryCount > 0 && error.code === "EBUSY") {
      await new Promise((resolve) => setTimeout(resolve, delay));
      await logWebRequest(req, res, statusCode, retryCount - 1, delay);
    } else {
      console.error("Error logging web request:", error);
    }
  }
};

module.exports = logWebRequest;