import { Link } from 'react-router-dom';
import MockDashboard from '../components/MockDashboard';
import './Home.css';

function Home() {
    const featuredProjects = [
        {
            id: 'pwanivote',
            title: 'PwaniVote',
            subtitle: 'Online Voting System for County Government',
            description: 'Built a secure online voting platform for the Kenyan coastal county government, handling voter registration, authentication, and real-time results.',
            tags: ['React', 'Role-Based Access', 'Real-time Updates', 'Authentication'],
            role: 'Frontend Developer',
            impact: 'Enabled secure digital voting for 50,000+ registered voters'
        },
        {
            id: 'infracred',
            title: 'InfraCred',
            subtitle: 'Public Infrastructure Reporting Dashboard',
            description: 'Developed the authority dashboard with role-based routing, frontend API integration, and live updates for infrastructure issue tracking.',
            tags: ['React', 'Dashboard', 'API Integration', 'Live Updates'],
            role: 'Frontend Developer',
            impact: 'Streamlined infrastructure issue reporting and tracking'
        },
        {
            id: 'furahashop',
            title: 'FurahaShop',
            subtitle: 'E-commerce Platform',
            description: 'Built a full-featured e-commerce platform with product management, cart functionality, and order processing.',
            tags: ['React', 'E-commerce', 'State Management', 'Forms'],
            role: 'Full-Stack Developer',
            impact: 'Complete shopping experience with real-time inventory'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-grid">
                        <div className="hero-content">
                            <div className="hero-badge">
                                <span className="badge badge-primary">Frontend Engineer Specializing in Dashboards</span>
                            </div>
                            <h1 className="hero-title">
                                Building Robust
                                <span className="hero-highlight"> Systems & Interfaces</span>
                            </h1>
                            <p className="hero-description">
                                I create complex, data-driven applications with role-based logic
                                and real-time integration for institutional platforms.
                            </p>
                            <div className="hero-actions">
                                <Link to="/projects" className="btn btn-primary">
                                    Case Studies
                                </Link>
                                <Link to="/contact" className="btn btn-secondary">
                                    Get in Touch
                                </Link>
                            </div>
                        </div>
                        <div className="hero-visual">
                            <MockDashboard />
                        </div>
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="section expertise">
                <div className="container">
                    <h2 className="section-title">Core Expertise</h2>
                    <div className="expertise-grid">
                        <div className="expertise-card">
                            <div className="expertise-icon">🎯</div>
                            <h3 className="expertise-title">Multi-Role Systems</h3>
                            <p className="expertise-description">
                                Building applications with complex role-based access control,
                                protected routes, and user-specific interfaces.
                            </p>
                        </div>
                        <div className="expertise-card">
                            <div className="expertise-icon">📊</div>
                            <h3 className="expertise-title">Dashboard Development</h3>
                            <p className="expertise-description">
                                Creating data-driven dashboards with real-time updates,
                                API integration, and intuitive data visualization.
                            </p>
                        </div>
                        <div className="expertise-card">
                            <div className="expertise-icon">🏛️</div>
                            <h3 className="expertise-title">Civic Platforms</h3>
                            <p className="expertise-description">
                                Developing institutional and government platforms that handle
                                sensitive data with security and reliability.
                            </p>
                        </div>
                        <div className="expertise-card">
                            <div className="expertise-icon">⚡</div>
                            <h3 className="expertise-title">Frontend Architecture</h3>
                            <p className="expertise-description">
                                Implementing robust routing structures, error handling,
                                loading states, and form validation patterns.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="section featured-projects">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Featured Case Studies</h2>
                        <Link to="/projects" className="section-link">
                            View all Case Studies →
                        </Link>
                    </div>

                    <div className="projects-grid">
                        {featuredProjects.map((project) => (
                            <Link
                                to={`/projects/${project.id}`}
                                key={project.id}
                                className="project-card"
                            >
                                <div className="project-header">
                                    <div>
                                        <h3 className="project-title">{project.title}</h3>
                                        <p className="project-subtitle">{project.subtitle}</p>
                                    </div>
                                    <span className="project-arrow">→</span>
                                </div>

                                <p className="project-description">{project.description}</p>

                                <div className="project-meta">
                                    <span className="project-role">{project.role}</span>
                                    <span className="project-impact">{project.impact}</span>
                                </div>

                                <div className="project-tags">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="badge">{tag}</span>
                                    ))}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-card">
                        <h2 className="cta-title">Let's Build Something Together</h2>
                        <p className="cta-description">
                            I'm looking to join a team that values clean code, thoughtful architecture,
                            and building products that make a real impact.
                        </p>
                        <Link to="/contact" className="btn btn-primary">
                            Contact Me
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
