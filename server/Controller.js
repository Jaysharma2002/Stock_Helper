
import { Product, Sale } from "./Schema.js";

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ product_id: 1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message
    });
  }
};

// ADD NEW PRODUCT
const addProduct = async (req, res) => {
  try {
    const {
      product_id,
      category,
      product_name,
      selling_price,
      current_stock,
      minimum_stock,
      target_stock
    } = req.body;

    const existingProduct = await Product.findOne({ product_id });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product ID already exists"
      });
    }

    const product = await Product.create({
      product_id,
      category,
      product_name,
      selling_price,
      current_stock,
      minimum_stock,
      target_stock
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to add product",
      error: error.message
    });
  }
};

// UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Failed to update product",
      error: error.message
    });
  }
};

// DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message
    });
  }
};

async function createSale(req, res) {
    try {
        const { items } = req.body;

        const saleItems = [];
        let totalAmount = 0;

        // Check stock and prepare sale items.
        for (const item of items) {
            const product = await Product.findById(item.product);

            if (!product || product.current_stock < item.quantity) {
                return res.status(400).json({
                    message: `Insufficient stock for ${product?.product_name || "a selected product"}. Sale cancelled.`
                });
            }

            const subtotal = product.selling_price * item.quantity;

            saleItems.push({
                product: product._id,
                product_name: product.product_name,
                quantity: item.quantity,
                selling_price: product.selling_price,
                subtotal: subtotal
            });

            totalAmount += subtotal;
        }

        // Deduct stock after checking all products.
        for (const item of saleItems) {
            await Product.findByIdAndUpdate(item.product, {
                $inc: { current_stock: -item.quantity }
            });
        }

        // Save the sale record.
        const sale = new Sale({
            items: saleItems,
            total_amount: totalAmount
        });

        await sale.save();

        return res.status(201).json({
            message: "Sale completed successfully.",
            sale: sale
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to complete the sale.",
            error: error.message
        });
    }
}

// GET SALES RECORDS
const getSalesRecords = async (req, res) => {
    try {
        const { month, year } = req.query;

        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 1);

        const sales = await Sale.find({
            sale_date: {
                $gte: startDate,
                $lt: endDate
            }
        }).sort({ sale_date: -1 });

        res.status(200).json({
            success: true,
            count: sales.length,
            sales
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch sales records",
            error: error.message
        });
    }
};

export default {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  createSale,
  getSalesRecords
};
