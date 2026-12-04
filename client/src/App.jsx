
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

import Dashboard from "./components/DashBoard";
import Inventory from "./components/Inventory";
import StockAlerts from "./components/StockAlerts";
import Billing from "./components/Billing";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SalesRecords from "./components/SalesRecords";
import "./App.css";

function AppLayout() {
    const location = useLocation();

    let title = "Dashboard";

    if (location.pathname === "/inventory") {
        title = "Inventory";
    } else if (location.pathname === "/stock-alerts") {
        title = "Stock Alerts";
    }else if (location.pathname === "/billing") {
    title = "Billing";
    } else if (location.pathname === "/sales-records") {
    title = "Sales Records";
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-content">
                <Header title={title} />

                <div className="page-content">
                    <Outlet />
                </div>

                <Footer />
            </div>
        </div>
    );
}

function App() {
    const [products, setProducts] = useState([]);

    async function fetchProducts() {
        try {
            const response = await axios.get(
                "http://localhost:8000/api/product/fetch"
            );
            setProducts(response.data.products);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }

    useEffect(function () {
        fetchProducts();
    }, []);

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />

                <Route element={<AppLayout />}>
                    <Route path="/dashboard" element={<Dashboard products={products} />}/>
                    <Route path="/inventory" element={ <Inventory products={products} refreshProducts={fetchProducts} />}/>
                    <Route path="/stock-alerts" element={<StockAlerts products={products} />}/>
                    <Route path="/billing" element={<Billing products={products} refreshProducts={fetchProducts} />}/>
                    <Route path="/sales-records" element={<SalesRecords />}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
