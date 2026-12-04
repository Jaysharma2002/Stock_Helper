import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProductForm from "./ProductForm";
import "../styles/Inventory.css";

function Inventory({ products, refreshProducts }) {
    const navigate = useNavigate();

    const [showForm, setShowForm] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Categories");

    function handleAdd() {
        setSelectedProduct(null);
        setShowForm(true);
    }

    function handleEdit(product) {
        setSelectedProduct(product);
        setShowForm(true);
    }

    function handleClose() {
        setShowForm(false);
        setSelectedProduct(null);
    }

    async function handleDelete(id) {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");

        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:8000/api/product/delete/${id}`);
                await refreshProducts();
            } catch (error) {
                alert(error.response?.data?.message || "Unable to delete product.");
            }
        }
    }

    const categories = ["All Categories", ...new Set(
        products.map(function (product) {
            return product.category;
        })
    )];

    const filteredProducts = products.filter(function (product) {
        const matchesSearch = product.product_name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All Categories" || product.category === category;

        return matchesSearch && matchesCategory;
    });


    return (
        <div className="inventory-page">

            <div className="inventory-header">
                <h3>All Products</h3>

                <div>
                    <button className="add-product-btn" onClick={handleAdd}>
                        Add Product
                    </button>

                    <button className="view-all-btn" onClick={() => navigate('/dashboard')}>
                        Back
                    </button>
                </div>
            </div>

            <div className="inventory-filters">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={function (event) {
                        setSearch(event.target.value);
                    }}
                />

                <select
                    value={category}
                    onChange={function (event) {
                        setCategory(event.target.value);
                    }}
                >
                    {categories.map(function (item) {
                        return (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        );
                    })}
                </select>
            </div>
                
            <div className="inventory-table-wrapper">
                <table className="inventory-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Selling Price</th>
                            <th>Current Stock</th>
                            <th>Minimum Stock</th>
                            <th>Target Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredProducts.length > 0 ? filteredProducts.map(product => (
                            <tr key={product._id}>
                                <td>{product.product_name}</td>
                                <td>{product.category}</td>
                                <td>₹{product.selling_price}</td>
                                <td>{product.current_stock}</td>
                                <td>{product.minimum_stock}</td>
                                <td>{product.target_stock}</td>
                                <td>
                                    <button onClick={() => handleEdit(product)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(product._id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="7">No products available.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {showForm && (
                <ProductForm
                    product={selectedProduct}
                    onClose={handleClose}
                    refreshProducts={refreshProducts}
                />
            )}
        </div>
    );
}

export default Inventory;