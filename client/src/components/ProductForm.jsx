
import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/ProductForm.css";

function ProductForm({ product, onClose, refreshProducts }) {
  const [formData, setFormData] = useState({
    product_id: "",
    category: "",
    product_name: "",
    selling_price: "",
    current_stock: "",
    minimum_stock: "",
    target_stock: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(product);

  useEffect(function () {
    if (product) {
      setFormData({
        product_id: product.product_id,
        category: product.category,
        product_name: product.product_name,
        selling_price: product.selling_price,
        current_stock: product.current_stock,
        minimum_stock: product.minimum_stock,
        target_stock: product.target_stock
      });
    }
  }, [product]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(function (previousData) {
      return {
        ...previousData,
        [name]: value
      };
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const numericFields = [
      "product_id",
      "selling_price",
      "current_stock",
      "minimum_stock",
      "target_stock"
    ];

    const data = { ...formData };

    for (const field of numericFields) {
      data[field] = Number(data[field]);
    }

    if (Object.values(data).some(function (value) {
      return value === "" || value === null || Number.isNaN(value);
    })) {
      setError("Please fill in all fields correctly.");
      return;
    }

    if (
      numericFields.some(function (field) {
        return !Number.isFinite(data[field]) || data[field] < 0;
      })
    ) {
      setError("Numeric values cannot be negative or invalid.");
      return;
    }

    if (!Number.isInteger(data.product_id) ||
        !Number.isInteger(data.current_stock) ||
        !Number.isInteger(data.minimum_stock) ||
        !Number.isInteger(data.target_stock)) {
      setError("Product ID and stock quantities must be whole numbers.");
      return;
    }

    if (data.target_stock < data.minimum_stock) {
      setError("Target stock should not be less than minimum stock.");
      return;
    }

    try {
      setLoading(true);

      if (isEditMode) {
        await axios.put(
          `http://localhost:8000/api/product/update/${product._id}`,
          data
        );
      } else {
        await axios.post(
          "http://localhost:8000/api/product/add",
          data
        );
      }

      await refreshProducts();
      onClose();
    } catch (error) {
      setError(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="product-modal-overlay">
      <div className="product-modal">
        <div className="product-modal-header">
          <div>
            <h2>{isEditMode ? "Edit Product" : "Add New Product"}</h2>
            <p>
              {isEditMode
                ? "Update the product information."
                : "Enter the details of the new product."}
            </p>
          </div>

          <button type="button" className="modal-close-btn"  onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="product-form-grid">
            <div className="form-group">
              <label>Product ID</label>
              <input type="number" name="product_id" value={formData.product_id} onChange={handleChange} placeholder="Enter product ID" required
                disabled={isEditMode} min="1" step="1"/>
            </div>

            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" value={formData.category} onChange={handleChange} placeholder="e.g. Pipes" required/>
            </div>

            <div className="form-group full-width">
              <label>Product Name</label>
              <input type="text" name="product_name" value={formData.product_name} onChange={handleChange} placeholder="Enter product name" required/>
            </div>

            <div className="form-group">
              <label>Selling Price (₹)</label>
              <input type="number" name="selling_price" value={formData.selling_price} onChange={handleChange} placeholder="Enter selling price"
                min="0" step="0.01" required/>
            </div>

            <div className="form-group">
              <label>Current Stock</label>
              <input type="number" name="current_stock" value={formData.current_stock} onChange={handleChange} placeholder="Enter current stock"
                min="0" step="1" required
              />
            </div>

            <div className="form-group">
              <label>Minimum Stock</label>
              <input type="number"  name="minimum_stock" value={formData.minimum_stock} onChange={handleChange} placeholder="Enter minimum stock"
                min="0" step="1" required/>
            </div>

            <div className="form-group">
              <label>Target Stock</label>
              <input type="number" name="target_stock"  value={formData.target_stock}  onChange={handleChange} placeholder="Enter target stock"
                min="0" step="1" required/>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="product-form-actions">
            <button type="button"  className="cancel-btn"  onClick={onClose}  disabled={loading}>
              Cancel
            </button>

            <button type="submit"  className="save-product-btn"  disabled={loading}>
              {loading? "Saving...": isEditMode ? "Save Changes": "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;
