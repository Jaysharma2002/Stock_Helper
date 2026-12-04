
import { useEffect, useState } from "react";
import axios from "axios";
import { CalendarDays, IndianRupee } from "lucide-react";
import "../styles/SalesRecords.css";

function SalesRecords() {
    const currentDate = new Date();

    const [month, setMonth] = useState(currentDate.getMonth() + 1);
    const [year, setYear] = useState(currentDate.getFullYear());
    const [sales, setSales] = useState([]);

    async function fetchSales() {
        try {
            const response = await axios.get(
                "http://localhost:8000/api/product/sales-records",
                {
                    params: { month, year }
                }
            );

            setSales(response.data.sales);
        } catch (error) {
            console.error("Failed to fetch sales:", error);
        }
    }

    useEffect(function () {
        fetchSales();
    }, [month, year]);

    const totalSales = sales.reduce(function (total, sale) {
        return total + sale.total_amount;
    }, 0);

    const monthNames = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    return (
        <div className="sales-records-page">
            <div className="sales-records-header">
                <div>
                    <h2>Sales Records</h2>
                    <p>View your previous sales by month.</p>
                </div>

                <div className="sales-month-filter">
                    <CalendarDays size={19} />

                    <select
                        value={month}
                        onChange={function (event) {
                            setMonth(Number(event.target.value));
                        }}
                    >
                        {monthNames.map(function (name, index) {
                            return (
                                <option key={name} value={index + 1}>
                                    {name}
                                </option>
                            );
                        })}
                    </select>

                    <input
                        type="number"
                        value={year}
                        onChange={function (event) {
                            setYear(Number(event.target.value));
                        }}
                    />
                </div>
            </div>

            <div className="sales-summary">
                <div>
                    <span>Total Sales</span>
                    <h2>{sales.length}</h2>
                </div>

                <div>
                    <span>Total Revenue</span>
                    <h2>
                        ₹{totalSales.toLocaleString("en-IN")}
                    </h2>
                </div>
            </div>

            <div className="sales-records-table-section">
                <h3>{monthNames[month - 1]} {year} Sales</h3>

                <div className="sales-records-table-wrapper">
                    <table className="sales-records-table">
                        <thead>
                            <tr>
                                <th>Sale ID</th>
                                <th>Date</th>
                                <th>Products</th>
                                <th>Total Quantity</th>
                                <th>Total Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {sales.length > 0 ? (
                                sales.map(function (sale) {
                                    const totalQuantity = sale.items.reduce(
                                        function (total, item) {
                                            return total + item.quantity;
                                        },
                                        0
                                    );

                                    return (
                                        <tr key={sale._id}>
                                            <td>{sale._id.slice(-6).toUpperCase()}</td>
                                            <td>
                                                {new Date(sale.sale_date).toLocaleDateString("en-IN")}
                                            </td>
                                            <td>{sale.items.length}</td>
                                            <td>{totalQuantity}</td>
                                            <td>
                                                ₹{sale.total_amount.toLocaleString("en-IN")}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="sales-records-empty">
                                        No sales records found for this month.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default SalesRecords;
