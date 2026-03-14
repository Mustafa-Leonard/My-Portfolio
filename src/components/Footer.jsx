import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-title">Leonard Lewa</h3>
                        <p className="footer-description">
                            Frontend Developer building modern web interfaces and robust 
                            institutional systems with a focus on UX and architecture.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Navigation</h4>
                        <div className="footer-links">
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/projects" className="footer-link">Projects</Link>
                            <Link to="/about" className="footer-link">About</Link>
                            <Link to="/contact" className="footer-link">Contact</Link>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Social</h4>
                        <div className="footer-links">
                            <a
                                href="https://github.com/Mustafa-Leonard"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-link"
                            >
                                GitHub
                            </a>
                            <a
                                href="https://linkedin.com/in/leonardlewa"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-link"
                            >
                                LinkedIn
                            </a>
                            <a
                                href="mailto:leonardlewa372@gmail.com"
                                className="footer-link"
                            >
                                Email
                            </a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {currentYear} Leonard Lewa. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
