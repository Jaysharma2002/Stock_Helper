
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    product_id: {
      type: Number,
      required: true,
      unique: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    product_name: {
      type: String,
      required: true,
      trim: true
    },
    selling_price: {
      type: Number,
      required: true,
      min: 0
    },
    current_stock: {
      type: Number,
      required: true,
      min: 0
    },
    minimum_stock: {
      type: Number,
      required: true,
      min: 0
    },
    target_stock: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    collection: "products"
  }
);

const salesSchema = new mongoose.Schema(
    {
        items: [
            {
                product: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "Product",
                    required: true
                },
                product_name: {
                    type: String,
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1
                },
                selling_price: {
                    type: Number,
                    required: true
                },
                subtotal: {
                    type: Number,
                    required: true
                }
            }
        ],
        total_amount: {
            type: Number,
            required: true
        },
        sale_date: {
            type: Date,
            default: Date.now
        }
    },
    { collection: "sales" }
);

const Product = mongoose.model("Product", productSchema);
const Sale = mongoose.model("Sale", salesSchema);

export { Product, Sale };
