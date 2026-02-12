import { Link } from 'react-router-dom';
import './Projects.css';

function Projects() {
    const projects = [
        {
            id: 'pwanivote',
            title: 'PwaniVote',
            subtitle: 'Online Voting System for County Government',
            description: 'Secure online voting platform for the Kenyan coastal county government with voter registration, authentication, and real-time results.',
            status: 'Live',
            year: '2026',
            role: 'Frontend Developer',
            technologies: ['React', 'React Router', 'Role-Based Access', 'Real-time Updates', 'Authentication', 'Form Validation'],
            keyFeatures: [
                'Multi-role system (Admin, Voter, Observer)',
                'Protected routes with role-based access',
                'Real-time vote counting and results',
                'Secure voter authentication with OTP',
                'Admin dashboard for election management'
            ]
        },
        {
            id: 'infracred',
            title: 'InfraCred',
            subtitle: 'Public Infrastructure Reporting Dashboard',
            description: 'Authority dashboard for tracking and managing public infrastructure issues with role-based routing and live updates.',
            status: 'Live',
            year: '2026',
            role: 'Frontend Developer',
            technologies: ['React', 'API Integration', 'Live Updates', 'Dashboard', 'Role-Based Routing', 'Form Handling'],
            keyFeatures: [
                'Authority dashboard with real-time updates',
                'Role-based routing (Citizen, Authority, Admin)',
                'Frontend API integration for issue tracking',
                'Live status updates and notifications',
                'Issue categorization and routing system'
            ]
        },
        {
            id: 'furahashop',
            title: 'FurahaShop',
            subtitle: 'E-commerce Platform',
            description: 'Full-featured e-commerce platform with product management, shopping cart, and order processing capabilities.',
            status: 'Prototype',
            year: '2026',
            role: 'Full-Stack Developer',
            technologies: ['React', 'Django', 'REST API', 'State Management', 'Forms', 'WebSocket'],
            keyFeatures: [
                'Product catalog with search and filtering',
                'Shopping cart with real-time updates',
                'Order management system',
                'Admin dashboard for inventory',
                'Customer and order tracking'
            ]
        }
    ];

    return (
        <div className="projects-page">
            <section className="projects-hero">
                <div className="container">
                    <h1 className="page-title">Projects</h1>
                    <p className="page-description">
                        Real-world applications demonstrating frontend engineering expertise in
                        multi-role systems, dashboards, and data-driven interfaces.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="projects-list">
                        {projects.map((project) => (
                            <div key={project.id} className="project-item">
                                <div className="project-item-header">
                                    <div className="project-item-meta">
                                        <span className="project-year">{project.year}</span>
                                        <span className="project-status-badge badge badge-success">
                                            {project.status}
                                        </span>
                                    </div>
                                    <h2 className="project-item-title">{project.title}</h2>
                                    <p className="project-item-subtitle">{project.subtitle}</p>
                                </div>

                                <div className="project-item-content">
                                    <p className="project-item-description">{project.description}</p>

                                    <div className="project-item-section">
                                        <h3 className="project-section-title">My Role</h3>
                                        <p className="project-section-text">{project.role}</p>
                                    </div>

                                    <div className="project-item-section">
                                        <h3 className="project-section-title">Key Features</h3>
                                        <ul className="project-features-list">
                                            {project.keyFeatures.map((feature, index) => (
                                                <li key={index} className="project-feature-item">
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="project-item-section">
                                        <h3 className="project-section-title">Technologies</h3>
                                        <div className="project-tech-tags">
                                            {project.technologies.map((tech) => (
                                                <span key={tech} className="badge">{tech}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <Link to={`/projects/${project.id}`} className="btn btn-primary">
                                        View Project Details →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Projects;
