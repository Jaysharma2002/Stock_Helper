import { AlertTriangle, ArrowRight, Package } from "lucide-react";
import "../styles/LowStockTable.css";
import { useNavigate } from "react-router-dom";


function LowStockTable({ products }) {

  const navigate = useNavigate();

  function getStockStatus(product) {
    if (product.current_stock === 0) {
      return "Out of Stock";
    }
    if (product.current_stock <= product.minimum_stock) {
      return "Low Stock";
    }
    return "In Stock";
  }


  function getReorderQuantity(product) {
    return Math.max(0, product.target_stock - product.current_stock);
  }


  const sortedProducts = [...products].sort(function (a, b) {
    const statusA = a.current_stock === 0 ? 0 : 1;
    const statusB = b.current_stock === 0 ? 0 : 1;

    if (statusA !== statusB) {
      return statusA - statusB;
    }

    const ratioA = a.current_stock / Math.max(a.minimum_stock, 1);
    const ratioB = b.current_stock / Math.max(b.minimum_stock, 1);

    return ratioA - ratioB;
  });

  return (
    <div className="low-stock-card">
      <div className="low-stock-header">
        <div className="low-stock-title">
          <div className="low-stock-icon">
            <AlertTriangle size={19} />
          </div>

          <div>
            <h3>Low Stock Products</h3>
            <p>Products that need your attention</p>
          </div>
        </div>

        <button className="view-all-btn" onClick={() => navigate("/dashboard")}>
          Back <ArrowRight size={16} />
        </button>
      </div>

      {sortedProducts.length === 0 ? (
        <div className="low-stock-empty">
          <Package size={35} />
          <h4>All products are well stocked!</h4>
          <p>No low-stock or out-of-stock products found.</p>
        </div>
      ) : (
        <div className="low-stock-table-wrapper">
          <table className="low-stock-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Current Stock</th>
                <th>Minimum Stock</th>
                <th>Reorder Qty.</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {sortedProducts.map(function (product) {
                const status = getStockStatus(product);

                return (
                  <tr key={product._id}>
                    <td className="product-name-cell">
                      <span>{product.product_name}</span>
                      <small>ID: {product.product_id}</small>
                    </td>

                    <td>{product.category}</td>
                    <td><strong>{product.current_stock}</strong></td>
                    <td>{product.minimum_stock}</td>

                    <td>
                      <strong className="reorder-quantity">
                        {getReorderQuantity(product)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`stock-status-badge ${
                          status === "Out of Stock"
                            ? "out-of-stock"
                            : "low-stock"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default LowStockTable;