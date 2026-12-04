import LowStockTable from "../components/LowStockTable";

function StockAlerts({ products = [] }) {

  const lowStockProducts = products.filter(function (product) {
    return product.current_stock <= product.minimum_stock;
  });

  return (
    <div className="stock-alerts-page">

      <LowStockTable products={lowStockProducts}/>
    </div>
  );
}

export default StockAlerts;