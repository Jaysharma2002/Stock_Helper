
import { UserCircle } from "lucide-react";
import "../styles/Header.css";

function Header({ title }) {
    return (
        <header className="app-header">
            <div className="header-title">
                <h2>{title}</h2>
                <p>Manage your hardware shop inventory</p>
            </div>

            <div className="header-profile">
                <UserCircle size={30} />
                <div>
                    <h4>Shop Admin</h4>
                    <span>Administrator</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
