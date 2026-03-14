import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    const techIcons = [
        { name: 'HTML', color: '#E34F26' },
        { name: 'CSS', color: '#1572B6' },
        { name: 'JavaScript', color: '#F7DF1E' },
        { name: 'TypeScript', color: '#3178C6' },
        { name: 'Python', color: '#3776AB' },
        { name: 'React', color: '#61DAFB' },
        { name: 'Vite', color: '#646CFF' }
    ];

    const sliderIcons = [
        { name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'TypeScript' },
        { name: 'Python' }, { name: 'React' }, { name: 'Vite' }, { name: 'Tailwind' },
        { name: 'Git' }, { name: 'Firebase' }, { name: 'Supabase' }
    ];

    const featuredProjects = [
        {
            id: 'deenflow',
            title: 'DeenFlow',
            subtitle: 'Islamic Community Management Platform',
            description: 'An Islamic community management platform with member dashboard, admin system, and Quran integration.',
            tags: ['React', 'Supabase', 'Quran API', 'Admin Dashboard'],
            role: 'Frontend Lead',
            impact: 'Integrated real-time community management and spiritual tools'
        },
        {
            id: 'pefa-church',
            title: 'Revival Fire PEFA Church System',
            subtitle: 'Church Management Platform',
            description: 'A church management platform for Revival Fire PEFA Church with admin and member interfaces.',
            tags: ['React', 'Firebase', 'Role-Based Access', 'Data Visualization'],
            role: 'Full-Stack Developer',
            impact: 'Enabled streamlined administrative workflows for church leadership'
        },
        {
            id: 'medisphere',
            title: 'MediSphere',
            subtitle: 'AI-Powered Pharmacy Platform',
            description: 'An AI-powered pharmacy platform with medicine catalog, prescriptions, and automated health services.',
            tags: ['React', 'AI/ML', 'Healthcare', 'Inventory System'],
            role: 'Frontend Developer',
            impact: 'Automated health services and optimized medical cataloging'
        }
    ];

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="floating-icons">
                    {techIcons.map((icon, index) => (
                        <div 
                            key={index} 
                            className={`floating-icon icon-${index}`}
                            style={{ 
                                left: `${Math.random() * 80 + 10}%`,
                                top: `${Math.random() * 80 + 10}%`,
                                animationDelay: `${index * 0.5}s`,
                                animationDuration: `${6 + Math.random() * 4}s`
                            }}
                        >
                            <span style={{ color: icon.color }}>{icon.name}</span>
                        </div>
                    ))}
                </div>
                
                <div className="container hero-container">
                    <div className="hero-content-centered">
                        <div className="hero-badge">
                            <span className="badge badge-primary">Frontend Developer</span>
                        </div>
                        <h1 className="hero-title">
                            Hi, I'm <span className="hero-highlight">Leonard</span>
                        </h1>
                        <p className="hero-description">
                            Frontend Developer building modern web interfaces.
                        </p>
                        <div className="hero-actions">
                            <Link to="/projects" className="btn btn-primary">
                                View Projects
                            </Link>
                            <Link to="/contact" className="btn btn-secondary">
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Stack Slider */}
            <section className="tech-stack-section">
                <div className="container">
                    <h2 className="section-title text-center mb-8">My Tech Stack</h2>
                    <div className="tech-slider">
                        <div className="tech-slider-track">
                            {[...sliderIcons, ...sliderIcons].map((icon, index) => (
                                <div key={index} className="tech-icon-item">
                                    <span className="tech-icon-name">{icon.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="section featured-projects">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Projects</h2>
                        <Link to="/projects" className="section-link">
                            View all projects →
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

            {/* Expertise Section */}
            <section className="section expertise secondary-bg">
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
