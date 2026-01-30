const fs = require("fs").promises; // Use the promise-based API of fs
const ExcelJS = require("exceljs");
const path = require("path"); // Use path module for reliable paths
const lockfile = require("proper-lockfile");

// --- Configuration ---
const logDirectory = path.resolve(__dirname, "..", "..", "..", ".."); // Directory where this script resides
const fileName = path.join(logDirectory, "logProductVisits.xlsx"); // Full path to the Excel file
const lockfilePath = path.join(logDirectory, "logProductVisits.xlsx.lock"); // Path for the lock file

const LOCK_OPTIONS = {
  retries: {
    // Options for retrying lock acquisition
    retries: 5, // Number of retries
    factor: 2, // Exponential backoff factor
    minTimeout: 200, // Minimum time between retries (ms)
    maxTimeout: 1000, // Maximum time between retries (ms)
  },
  stale: 15000, // Consider lock stale after 15 seconds (ms) - adjust if writes take longer
  realpath: false, // Avoids potential issues on some systems, especially with network drives
  lockfilePath: lockfilePath, // Explicitly provide lockfile path
};
// --- End Configuration ---

// --- Helper Function for Handling Corrupted Files ---
async function handleCorruption(corruptedPath) {
  const timestamp = Date.now();
  const backupPath = `${corruptedPath}.corrupted.${timestamp}`;
  console.warn(
    `Excel file ${corruptedPath} appears corrupted or invalid. Attempting to rename to ${backupPath}`
  );
  try {
    // Ensure the directory exists before trying to rename within it
    await fs.mkdir(path.dirname(corruptedPath), { recursive: true });
    await fs.rename(corruptedPath, backupPath);
    console.log(`Corrupted file renamed to ${backupPath}`);
  } catch (renameError) {
    if (renameError.code !== "ENOENT") {
      console.error(
        `Failed to rename corrupted file ${corruptedPath}:`,
        renameError
      );
    } else {
      console.warn(
        `Corrupted file ${corruptedPath} did not exist when trying to rename it.`
      );
    }
  }
}

// --- Main Logging Function ---
const logProductVisits = async (productId, productName) => {
  const currentDate = new Date();
  const formattedDate = `${currentDate.getDate()}-${
    currentDate.getMonth() + 1
  }-${currentDate.getFullYear()}`;
  const formattedTime = `${currentDate
    .getHours()
    .toString()
    .padStart(2, "0")}:${currentDate
    .getMinutes()
    .toString()
    .padStart(2, "0")}:${currentDate.getSeconds().toString().padStart(2, "0")}`;

  let release; // Variable to hold the lock release function

  try {
    // --- Step 1: Ensure Log Directory Exists ---
    try {
      await fs.mkdir(logDirectory, { recursive: true });
    } catch (dirError) {
      console.error(
        `CRITICAL: Failed to create or access log directory ${logDirectory}. Cannot proceed.`,
        dirError
      );
      return;
    }

    // --- Step 2: Acquire Exclusive Lock ---
    console.log(`Attempting to acquire lock for ${fileName}...`);
    release = await lockfile.lock(fileName, LOCK_OPTIONS);
    console.log(`Lock acquired for ${fileName}`);

    // --- Step 3: Perform File Operations (Safely within the lock) ---
    let workbook = new ExcelJS.Workbook();
    let worksheet;
    let fileNeedsCreation = false; // Flag to indicate if we need to create file content

    try {
      // Attempt to read the existing workbook
      await workbook.xlsx.readFile(fileName);
      worksheet = workbook.getWorksheet("Visits");

      if (!worksheet) {
        console.warn(
          `File ${fileName} exists but 'Visits' sheet not found. Creating sheet.`
        );
        worksheet = workbook.addWorksheet("Visits");
        worksheet.addRow(["Date", "Time", "Product Id", "productName"]);
      }
    } catch (readError) {
      // --- MODIFIED ERROR HANDLING ---
      // Check for file not found (by code OR by message string)
      if (
        readError.code === "ENOENT" ||
        (readError instanceof Error &&
          readError.message.startsWith("File not found"))
      ) {
        console.log(
          `File ${fileName} not found (reported by OS or exceljs). Will create new file and sheet.`
        );
        fileNeedsCreation = true; // Mark for creation

        // Check for common corruption signatures
      } else if (
        readError.message.includes("Corrupted zip") ||
        readError.message.includes("central dir") ||
        readError.message.includes("End of data reached")
      ) {
        await handleCorruption(fileName);
        fileNeedsCreation = true; // Mark for creation after handling corruption

        // Handle other unexpected read errors
      } else {
        console.error("Unexpected error reading Excel file:", readError);
        throw readError; // Re-throw unexpected errors
      }
      // --- END MODIFIED ERROR HANDLING ---

      // If file needs creation (due to ENOENT, 'File not found' message, or corruption)
      if (fileNeedsCreation) {
        console.log(`Initializing new workbook and worksheet for ${fileName}.`);
        workbook = new ExcelJS.Workbook(); // Start with a fresh workbook instance
        worksheet = workbook.addWorksheet("Visits");
        worksheet.addRow(["Date", "Time", "Product Id", "productName"]); // Add headers
      }
    }

    // --- Step 4: Add the Log Entry ---
    if (!worksheet) {
      console.error(
        "CRITICAL: Worksheet is unexpectedly undefined after read/create attempt. Aborting write."
      );
      throw new Error("Worksheet could not be obtained or created.");
    }

    const newRow = worksheet.addRow();
    newRow.getCell("A").value = formattedDate;
    newRow.getCell("B").value = formattedTime;
    newRow.getCell("C").value = productId;
    newRow.getCell("D").value = productName;

    // --- Step 5: Write the Updated Workbook Back ---
    console.log(`Writing updates to ${fileName}...`);
    await workbook.xlsx.writeFile(fileName);
    console.log(`Product Visit logged for ID: ${productId} to ${fileName}.`);
  } catch (error) {
    // --- Handle Errors during the entire process ---
    if (error.code === "ELOCKED") {
      console.error(
        `Failed to acquire lock for ${fileName} after multiple retries. Log entry skipped.`
      );
    } else if (error.code === "ENOENT" && release) {
      console.error(
        `File ${fileName} was deleted unexpectedly after lock was acquired. Logging failed.`
      );
    } else {
      // Catch-all for other errors (like the re-thrown read error if it wasn't handled above)
      console.error("Error during product visit logging process:", error);
    }
  } finally {
    // --- Step 6: Release the Lock (Crucial!) ---
    if (release) {
      try {
        await release();
        console.log(`Lock released for ${fileName}`);
      } catch (releaseError) {
        console.error(
          `CRITICAL: Failed to release lock for ${fileName}. Manual cleanup needed?`,
          releaseError
        );
      }
    } else {
      // Only log if lock was attempted but failed before assignment (e.g., dir creation failed)
      // console.log(`No lock was acquired for ${fileName}, skipping release.`);
    }
  }
};

module.exports = logProductVisits;