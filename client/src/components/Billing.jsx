
import { useState } from "react";
import axios from "axios";
import { Trash2, Plus, ShoppingCart } from "lucide-react";
import "../styles/Billing.css";

function Billing({ products, refreshProducts }) {
    const [selectedProduct, setSelectedProduct] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [billItems, setBillItems] = useState([]);
    const [loading, setLoading] = useState(false);

    function handleAddProduct() {
        const product = products.find(function (item) {
            return item._id === selectedProduct;
        });

        if (!product) {
            alert("Please select a product.");
            return;
        }

        if (quantity <= 0 || !Number.isInteger(Number(quantity))) {
            alert("Please enter a valid quantity.");
            return;
        }

        const existingItem = billItems.find(function (item) {
            return item.product === product._id;
        });

        const alreadyAdded = existingItem ? existingItem.quantity : 0;

        if (alreadyAdded + Number(quantity) > product.current_stock) {
            alert(`Only ${product.current_stock} units are available.`);
            return;
        }

        if (existingItem) {
            setBillItems(billItems.map(function (item) {
                if (item.product === product._id) {
                    return {
                        ...item,
                        quantity: item.quantity + Number(quantity)
                    };
                }

                return item;
            }));
        } else {
            setBillItems([
                ...billItems,
                {
                    product: product._id,
                    product_name: product.product_name,
                    selling_price: product.selling_price,
                    quantity: Number(quantity)
                }
            ]);
        }

        setSelectedProduct("");
        setQuantity(1);
    }

    function handleRemoveProduct(productId) {
        setBillItems(billItems.filter(function (item) {
            return item.product !== productId;
        }));
    }

    const totalAmount = billItems.reduce(function (total, item) {
        return total + item.selling_price * item.quantity;
    }, 0);

    async function handleCompleteSale() {
        if (billItems.length === 0) {
            alert("Please add products to the bill.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:8000/api/product/sales",
                {
                    items: billItems.map(function (item) {
                        return {
                            product: item.product,
                            quantity: item.quantity
                        };
                    })
                }
            );

            alert(response.data.message);

            setBillItems([]);
            await refreshProducts();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to complete the sale."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="billing-page">
            <div className="billing-header">
                <div>
                    <h2>New Sale</h2>
                    <p>Select products and create a customer bill.</p>
                </div>
            </div>

            <div className="billing-content">

                <div className="billing-product-section">
                    <h3><Plus size={19} /> Add Products</h3>

                    <div className="billing-product-form">
                        <div className="billing-field">
                            <label>Select Product</label>
                            <select
                                value={selectedProduct}
                                onChange={function (event) {
                                    setSelectedProduct(event.target.value);
                                }}
                            >
                                <option value="">Choose a product</option>

                                {products.map(function (product) {
                                    return (
                                        <option
                                            key={product._id}
                                            value={product._id}
                                            disabled={product.current_stock <= 0}
                                        >
                                            {product.product_name} - ₹{product.selling_price}
                                            {" "} (Stock: {product.current_stock})
                                        </option>
                                    );
                                })}
                            </select>
                        </div>

                        <div className="billing-field">
                            <label>Quantity</label>
                            <input
                                type="number"
                                min="1"
                                value={quantity}
                                onChange={function (event) {
                                    setQuantity(Number(event.target.value));
                                }}
                            />
                        </div>

                        <button
                            className="billing-add-btn"
                            onClick={handleAddProduct}
                        >
                            <Plus size={17} /> Add
                        </button>
                    </div>
                </div>

                <div className="billing-table-section">
                    <h3><ShoppingCart size={19} /> Bill Items</h3>

                    <div className="billing-table-wrapper">
                        <table className="billing-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Subtotal</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {billItems.length > 0 ? (
                                    billItems.map(function (item) {
                                        return (
                                            <tr key={item.product}>
                                                <td>{item.product_name}</td>
                                                <td>₹{item.selling_price}</td>
                                                <td>{item.quantity}</td>
                                                <td>
                                                    ₹{item.selling_price * item.quantity}
                                                </td>
                                                <td>
                                                    <button
                                                        className="billing-remove-btn"
                                                        onClick={function () {
                                                            handleRemoveProduct(item.product);
                                                        }}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="billing-empty">
                                            No products added yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="billing-total-section">
                    <div>
                        <span>Total Amount</span>
                        <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>
                    </div>

                    <button
                        className="billing-complete-btn"
                        onClick={handleCompleteSale}
                        disabled={loading || billItems.length === 0}
                    >
                        {loading ? "Processing..." : "Complete Sale"}
                    </button>
                </div>

            </div>
        </div>
    );
}

export default Billing;
