import "../styles/DashBoard.css";
import { Package, AlertTriangle, PackageX, IndianRupee ,TrendingUp, Boxes ,Receipt ,Layers} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";


function Dashboard({ products = [] }) {

  const navigate = useNavigate();

  const [sales, setSales] = useState([]);

  useEffect(function () {
    async function fetchSales() {
      try {
        const currentDate = new Date();

        const response = await axios.get(
          "http://localhost:8000/api/product/sales-records",
          {
            params: {
              month: currentDate.getMonth() + 1,
              year: currentDate.getFullYear()
            }
          }
        );

        setSales(response.data.sales);
      } catch (error) {
        console.error("Error fetching sales:", error);
      }
    }

    fetchSales();
  }, []);


  const totalProducts = products.length;

  const outOfStock = products.filter(function (product) {
    return product.current_stock === 0;
  }).length;

  const lowStock = products.filter(function (product) {
    return product.current_stock > 0 &&
      product.current_stock <= product.minimum_stock;
  }).length;

  const totalStockValue = products.reduce(function (total, product) {
    return total + product.current_stock * product.selling_price;
  }, 0);

   const totalUnits = products.reduce(function (total, product) {
    return total + product.current_stock;
  }, 0);

  const totalCategories = new Set(
    products.map(function (product) {
      return product.category;
    })
  ).size;

  const totalSales = sales.length;

  const totalRevenue = sales.reduce(function (total, sale) {
    return total + sale.total_amount;
  }, 0);

  return (
    <div className="dashboard-page">

      <div className="summary-cards">

        <div className="summary-card" onClick={() => navigate("/inventory")}>
          <div className="summary-card-icon total-icon">
            <Package size={22} />
          </div>
          <div>
            <p>Total Products</p>
            <h2>{totalProducts}</h2>
          </div>
        </div>

        <div className="summary-card" onClick={() => navigate("/stock-alerts")}>
          <div className="summary-card-icon low-icon">
            <AlertTriangle size={22} />
          </div>
          <div>
            <p>Low Stock</p>
            <h2>{lowStock}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon out-icon">
            <PackageX size={22} />
          </div>
          <div>
            <p>Out of Stock</p>
            <h2>{outOfStock}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon value-icon">
            <IndianRupee size={22} />
          </div>
          <div>
            <p>Total Stock Value</p>
            <h2>₹{totalStockValue.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon total-icon">
            <Boxes size={22} />
          </div>
          <div>
            <p>Total Units in Stock</p>
            <h2>{totalUnits}</h2>
          </div>
        </div>

        <div className="summary-card">
          <div className="summary-card-icon low-icon">
            <Layers size={22} />
          </div>
          <div>
            <p>Total Categories</p>
            <h2>{totalCategories}</h2>
          </div>
        </div>

        <div className="summary-card" onClick={() => navigate("/sales-records")}>
          <div className="summary-card-icon out-icon">
            <Receipt size={22} />
          </div>
          <div>
            <p>Total Sales This Month</p>
            <h2>{totalSales}</h2>
          </div>
        </div>

        <div className="summary-card" onClick={() => navigate("/sales-records")}>
          <div className="summary-card-icon value-icon">
            <TrendingUp size={22} />
          </div>
          <div>
            <p>Revenue This Month</p>
            <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;