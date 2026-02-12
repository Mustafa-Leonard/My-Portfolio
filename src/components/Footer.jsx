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
                            Frontend Engineer specializing in dashboards, multi-role systems,
                            and civic/institutional platforms.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Quick Links</h4>
                        <div className="footer-links">
                            <a href="/" className="footer-link">Home</a>
                            <a href="/projects" className="footer-link">Projects</a>
                            <a href="/about" className="footer-link">About</a>
                            <a href="/contact" className="footer-link">Contact</a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4 className="footer-heading">Connect</h4>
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
                                href="mailto:leonardlewa372@gmail.com"
                                className="footer-link"
                            >
                                Email
                            </a>
                            <a
                                href="https://linkedin.com/in/leonardlewa"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-link"
                            >
                                LinkedIn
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
