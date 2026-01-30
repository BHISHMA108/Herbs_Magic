const env = require("dotenv")
const ExcelJS = require('exceljs');
const path = require('path');
env.config()
const express = require("express");
const router = express.Router();
const Sale = require("../../models/sales")
const authenticateUser = require("../../middleware/authenticateUser")
const fetch = require("node-fetch");
const TRACKING_KEY = process.env.TRACKING_MORE_KEY
const getTrackingUrl = require("../getTrackingUrl")
const urlEnds = {
    "ShipRocket": "shiprocket",
    "Xpressbess": "xpressbees",
    "Delhivery": "delhivery",
    "Ekart": "ekart",
    "Ecom Express": 'ecom-express',
    "BlueDart": "bluedart"
};




// Define the route to get records with orderStatus 'Created'
router.get("/api/sales/created", authenticateUser(['admin']), async (req, res) => {
    try {
        const sales = await Sale.find({ orderStatus: "Created" }).populate('orderDetails.product','productName');
        res.json(sales);
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});

router.post('/api/sales/created', authenticateUser(['admin']), async (req, res) => {
    const { orderId, courierPartner, trackingId } = req.body;
    const url = await getTrackingUrl(trackingId, courierPartner)
    Sale.findOneAndUpdate({ orderId: orderId }, { orderStatus: 'Placed', trackingUrl: url, deliveryAgent: courierPartner, deliveryId: trackingId }, { new: true })
        .then(succ => {
            res.json({ message: "Order Placed", updatedOrder: succ })
        })
        .catch(err => {
            console.log(err)
            res.json({ error: "Error while placing order." })
        })
})

router.get("/api/sales/placed", authenticateUser(['admin']), async (req, res) => {
    try {
        const sales = await Sale.find({ orderStatus: "Placed" }).populate('orderDetails.product','productName');
        res.json(sales);
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});
router.post('/api/sales/delivered', authenticateUser(['admin']), async (req, res) => {
    const { orderId, courierPartner, trackingId } = req.body;
    const url = await getTrackingUrl(trackingId, courierPartner)
    Sale.findOneAndUpdate({ orderId: orderId }, { orderStatus: 'Delivered', trackingUrl: url, deliveryAgent: courierPartner, deliveryId: trackingId }, { new: true })
        .then(succ => {
            res.json({ message: "Order Delivered", updatedOrder: succ })
        })
        .catch(err => {
            console.log(err)
            res.json({ error: "Error while placing order." })
        })
});
router.get("/api/sales/delivered", authenticateUser(['admin']), async (req, res) => {
    try {
        const sales = await Sale.find({ orderStatus: "Delivered" }).populate('orderDetails.product','productName');
        res.json(sales);
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get('/api/datesales', async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const sales = await Sale.find({
            orderDate: { $gte: new Date(startDate), $lte: new Date(endDate) }
        })
        .select('deliveryAddress Name paymentMode paymentAgent finalTotalPrice taxes orderDate orderStatus orderDetails customerId')
        .populate('orderDetails.product', 'productName hsn')

        console.log(sales);
        const salesWithProductStrings = sales.map(sale => {
            let productString = '';

            sale.orderDetails.forEach(innerArray => {
                innerArray.forEach(orderDetail => {
                    if (orderDetail.product) {
                        productString += orderDetail.product.productName + ' = ' + orderDetail.hsn + ', ';
                    }
                });
            });

            // Remove the trailing comma and space
            productString = productString.slice(0, -2);
            const cgst = sale.taxes / 2;
            const sgst = sale.taxes / 2;
            const customerName = sale.deliveryAddress.Name;
            const deliveryAddress = sale.deliveryAddress.Address
            ;


            return {
                customerName: customerName,
                deliveryAddress: deliveryAddress,
                Name: sale.Name,
                paymentMode: sale.paymentMode,
                paymentAgent: sale.paymentAgent,
                finalTotalPrice: sale.finalTotalPrice,
                cgst: cgst,
                sgst: sgst,
                orderDate: sale.orderDate,
                orderStatus: sale.orderStatus,
                productNameHSNCODE: productString,
               
            };
        });

        res.json(salesWithProductStrings);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal server error" });
    }
});


router.get("/api/blogvisits",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'blogVisits.xlsx');

        // Create a new workbook
        const workbook = new ExcelJS.Workbook();

        // Load the workbook from the file
        workbook.xlsx.readFile(filePath)
            .then(() => {
                // Get the first worksheet
                const worksheet = workbook.getWorksheet(1);

                // Initialize an array to hold the data
                const data = [];

                // Iterate through each row (excluding header)
                worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
                    if (rowNumber !== 1) { // Exclude header row
                        const rowData = {};
                        // Iterate through each cell in the row
                        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                            // Store cell value in rowData
                            rowData[worksheet.getRow(1).getCell(colNumber).value] = cell.value;
                        });
                        // Push rowData to data array
                        data.push(rowData);
                    }
                });

                // Send the data as JSON response
                res.status(200).json({ blogVisits: data });
            })
            .catch(error => {
                console.error('Error reading Excel file:', error);
                res.status(500).json({ error: 'Internal server error' });
            });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get("/api/sendblogvisits",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'blogVisits.xlsx');

    
        res.sendFile(filePath, (err) => {
            if (err) {
                console.error("Error sending file:", err);
                res.status(500).json({ error: "Internal server error" });
            } else {
                console.log("File sent successfully");
            }
        });
    }catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});


router.get("/api/addToCartLogs",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'AddToCartLog.xlsx');

        const workbook = new ExcelJS.Workbook();

        // Load the workbook from the file
        workbook.xlsx.readFile(filePath)
            .then(() => {
                // Get the first worksheet
                const worksheet = workbook.getWorksheet(1);

                // Initialize an array to hold the data
                const data = [];

                // Iterate through each row (excluding header)
                worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
                    if (rowNumber !== 1) { // Exclude header row
                        const rowData = {};
                        // Iterate through each cell in the row
                        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                            // Store cell value in rowData
                            rowData[worksheet.getRow(1).getCell(colNumber).value] = cell.value;
                        });
                        // Push rowData to data array
                        data.push(rowData);
                    }
                });

                // Send the data as JSON response
                res.status(200).json({ data });
            })
            .catch(error => {
                console.error('Error reading Excel file:', error);
                res.status(500).json({ error: 'Internal server error' });
            });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});


router.get("/api/addToWishlistLogs",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'addToWishlistLog.xlsx');
        const workbook = new ExcelJS.Workbook();

        // Load the workbook from the file
        workbook.xlsx.readFile(filePath)
            .then(() => {
                // Get the first worksheet
                const worksheet = workbook.getWorksheet(1);

                // Initialize an array to hold the data
                const data = [];

                // Iterate through each row (excluding header)
                worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
                    if (rowNumber !== 1) { // Exclude header row
                        const rowData = {};
                        // Iterate through each cell in the row
                        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                            // Store cell value in rowData
                            rowData[worksheet.getRow(1).getCell(colNumber).value] = cell.value;
                        });
                        // Push rowData to data array
                        data.push(rowData);
                    }
                });

                // Send the data as JSON response
                res.status(200).json({ data });
            })
            .catch(error => {
                console.error('Error reading Excel file:', error);
                res.status(500).json({ error: 'Internal server error' });
            });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});

router.get("/api/viewsLogs",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'logProductVisits.xlsx');
        const workbook = new ExcelJS.Workbook();

        // Load the workbook from the file
        workbook.xlsx.readFile(filePath)
            .then(() => {
                // Get the first worksheet
                const worksheet = workbook.getWorksheet(1);

                // Initialize an array to hold the data
                const data = [];

                // Iterate through each row (excluding header)
                worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
                    if (rowNumber !== 1) { // Exclude header row
                        const rowData = {};
                        // Iterate through each cell in the row
                        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                            // Store cell value in rowData
                            rowData[worksheet.getRow(1).getCell(colNumber).value] = cell.value;
                        });
                        // Push rowData to data array
                        data.push(rowData);
                    }
                });

                // Send the data as JSON response
                res.status(200).json({ data });
            })
            .catch(error => {
                console.error('Error reading Excel file:', error);
                res.status(500).json({ error: 'Internal server error' });
            });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});


router.get("/api/searchedLogs",  async (req, res) => {
    try {
        // Get the absolute path to the Excel file
        const filePath = path.resolve(__dirname, '..', '..', 'SearchedLog.xlsx');
        const workbook = new ExcelJS.Workbook();

        // Load the workbook from the file
        workbook.xlsx.readFile(filePath)
            .then(() => {
                // Get the first worksheet
                const worksheet = workbook.getWorksheet(1);

                // Initialize an array to hold the data
                const data = [];

                // Iterate through each row (excluding header)
                worksheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
                    if (rowNumber !== 1) { // Exclude header row
                        const rowData = {};
                        // Iterate through each cell in the row
                        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
                            // Store cell value in rowData
                            rowData[worksheet.getRow(1).getCell(colNumber).value] = cell.value;
                        });
                        // Push rowData to data array
                        data.push(rowData);
                    }
                });

                // Send the data as JSON response
                res.status(200).json({ data });
            })
            .catch(error => {
                console.error('Error reading Excel file:', error);
                res.status(500).json({ error: 'Internal server error' });
            });
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = router