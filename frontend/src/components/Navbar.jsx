import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="nav-brand">
                <div className="brand-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <Link to="/" className="brand-name" style={{ textDecoration: "none" }}>
                    MedExplain<span className="highlight">AI</span>
                </Link>
            </div>
            <div className="nav-links">
                <a href="#" className="nav-link">How it Works</a>
                <a href="#" className="nav-link">Privacy &amp; Security</a>

                {user ? (
                    <div className="nav-user-group">
                        <div className="nav-avatar" title={user.name}>
                            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <span className="nav-user-name">{user.name}</span>
                        <button className="nav-btn-outline" onClick={handleLogout}>
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <div className="nav-auth-group">
                        <Link to="/login" className="nav-btn-ghost">Sign In</Link>
                        <Link to="/signup" className="nav-btn-primary" style={{ textDecoration: "none" }}>
                            Get Started
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
