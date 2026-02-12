import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <Link to="/" className="logo">
                        <span className="logo-name">Leonard Lewa</span>
                        <span className="logo-title">Frontend Engineer</span>
                    </Link>

                    <nav className="nav">
                        <Link to="/" className={`nav-link ${isActive('/')}`}>
                            Home
                        </Link>
                        <Link to="/projects" className={`nav-link ${isActive('/projects')}`}>
                            Case Studies
                        </Link>
                        <Link to="/about" className={`nav-link ${isActive('/about')}`}>
                            About
                        </Link>
                        <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
                            Contact
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;
