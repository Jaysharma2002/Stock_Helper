
import express from "express";
import productController from "./Controller.js";

const router = express.Router();

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  createSale,
  getSalesRecords
} = productController;

router.get("/fetch", getProducts);
router.post("/add", addProduct);
router.put("/update/:id", updateProduct);
router.delete("/delete/:id", deleteProduct);
router.post("/sales", createSale);
router.get("/sales-records", getSalesRecords);

export default router;
