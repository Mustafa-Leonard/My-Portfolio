import { Link } from 'react-router-dom';
import './Projects.css';

function Projects() {
    const projects = [
        {
            id: 'deenflow',
            title: 'DeenFlow',
            subtitle: 'Islamic Community Management Platform',
            description: 'An Islamic community management platform with member dashboard, admin system, and Quran integration.',
            status: 'Live',
            year: '2026',
            role: 'Frontend Lead',
            technologies: ['React', 'Supabase', 'Quran API', 'Admin Dashboard', 'Tailwind', 'Responsive Design'],
            keyFeatures: [
                'Multi-role system (Admin, Member, Faculty)',
                'Integrated Quran player and reading system',
                'Academy management with learning paths',
                'Real-time community notifications',
                'Customized Islamic-themed dashboard'
            ]
        },
        {
            id: 'pefa-church',
            title: 'Revival Fire PEFA Church System',
            subtitle: 'Church Management Platform',
            description: 'A church management platform for Revival Fire PEFA Church with admin and member interfaces.',
            status: 'Live',
            year: '2026',
            role: 'Full-Stack Developer',
            technologies: ['React', 'Firebase', 'Role-Based Access', 'Data Visualization', 'Cloud Firestore', 'Analytics'],
            keyFeatures: [
                'Member database and attendance tracking',
                'Ministry management and coordination',
                'Donation tracking and financial reporting',
                'Live stream integration',
                'Admin dashboard for real-time insights'
            ]
        },
        {
            id: 'medisphere',
            title: 'MediSphere',
            subtitle: 'AI-Powered Pharmacy Platform',
            description: 'An AI-powered pharmacy platform with medicine catalog, prescriptions, and automated health services.',
            status: 'Prototype',
            year: '2026',
            role: 'Frontend Developer',
            technologies: ['React', 'AI/ML Integration', 'Healthcare API', 'Inventory System', 'Real-time Analytics'],
            keyFeatures: [
                'AI-powered symptom checker and health guide',
                'Comprehensive medicine catalog with prescriptions',
                'Automated pharmacy inventory management',
                'Customer health record tracking',
                'Order and prescription processing system'
            ]
        }
    ];

    return (
        <div className="projects-page">
            <section className="projects-hero">
                <div className="container">
                    <h1 className="page-title">Projects</h1>
                    <p className="page-description">
                        Building modern web interfaces and complex systems for diverse community and institutional needs.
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
                                        <span className={`project-status-badge badge ${project.status === 'Live' ? 'badge-success' : 'badge-primary'}`}>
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
                                        View details →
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
