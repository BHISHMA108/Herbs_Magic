const InventoryCount = require('../../../models/inventoryCount');
const inventoryDetails = require("../../../models/inventoryDetails")
const Product = require('../../../models/product');

const StockIn = async (req, res) => {
    const { productID, productCount } = req.body;
  
    const orderCountNo = await inventoryDetails.countDocuments({})
    const orderId = "OID"+(orderCountNo+1)
  
    try {
      const product = await Product.findOne({ productID: productID }).populate("productType", 'name')
        .populate('productDomain', 'name')
      const stock = new inventoryDetails({
        productID,
        productName:product.productName,
        productType: product.productDomain.name,
        productDomain: product.productDomain.name,
        operation: 'stock-In',
        productCount,
        orderId
      })
  
  
      const savedStock = await stock.save();
  
      const inventory = await InventoryCount.findOne({ productID: savedStock.productID });
  
      if (!inventory) {
        return res.status(404).json({ message: `No product with product ID ${productID} exists.` });
      }
  
      inventory.count += productCount;
      const updatedInventory = await inventory.save();
  
      return res.status(201).json({
        message: `Successfully added ${productCount} ${product.productName} to the inventory`,
        updatedCount: updatedInventory.count,
        _id:product._id
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'An error occurred', message:err.message });
    }
  }

const StockOut = async (req, res) => {
    const { productID, productCount } = req.body;
    const orderCountNo = await inventoryDetails.countDocuments({})
    const orderId = "OID"+(orderCountNo+1)
  
    try {
      const inventory = await InventoryCount.findOne({ productID });
  
      if (!inventory) {
        return res.status(404).json({ message: `No product with product ID ${productID} exists.` });
      }
  
      if (inventory.count < productCount) {
        return res.status(400).json({ message: 'Insufficient stock' });
      }
  
      const product = await Product.findOne({ productID: productID }).populate("productType", 'name')
        .populate('productDomain', 'name')
      const stock = new inventoryDetails({
        productID,
        productName:product.productName,
        productType: product.productDomain.name,
        productDomain: product.productDomain.name,
        operation: 'stock-In',
        productCount,
        orderId
      })
  
      const savedStock = await stock.save();
  
      inventory.count -= productCount;
      const updatedInventory = await inventory.save();
  
      return res.status(200).json({
        message: `Successfully deducted ${productCount} ${stock.productName}  from the inventory.`,
        updatedCount: updatedInventory.count,
        _id:product._id
      });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'An error occurred', message:err.message });
    }
}

module.exports = { StockIn, StockOut };