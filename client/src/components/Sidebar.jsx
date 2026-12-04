
import { NavLink } from "react-router-dom";
import {LayoutDashboard,Package,AlertTriangle,Receipt,ChartNoAxesCombined } from "lucide-react";
import "../styles/Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <h2>Stock Helper</h2>
                <p>Inventory Management</p>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/dashboard" className="sidebar-link">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                <NavLink to="/inventory" className="sidebar-link">
                    <Package size={20} />
                    <span>Inventory</span>
                </NavLink>

                <NavLink to="/stock-alerts" className="sidebar-link">
                    <AlertTriangle size={20} />
                    <span>Stock Alerts</span>
                </NavLink>
                <NavLink to="/billing" className="sidebar-link">
                    <Receipt  size={20} />
                    <span>Billing</span>
                </NavLink>
                <NavLink to="/sales-records" className="sidebar-link">
                    <ChartNoAxesCombined  size={20} />
                    <span>Sales Records</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <p>© 2026 Stock Helper</p>
            </div>
        </aside>
    );
}

export default Sidebar;
