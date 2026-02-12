import { useParams, Link, Navigate } from 'react-router-dom';
import './ProjectDetail.css';

function ProjectDetail() {
    const { projectId } = useParams();

    const projectsData = {
        pwanivote: {
            title: 'PwaniVote',
            subtitle: 'Online Voting System for County Government',
            year: '2026',
            status: 'Live',
            role: 'Frontend Developer',
            overview: 'Built a secure online voting platform for the Kenyan coastal county government. The system handles voter registration, authentication via OTP, and real-time vote counting with comprehensive admin controls.',

            methodology: [
                {
                    title: 'Discovery & Security Planning',
                    description: 'Identified critical security requirements for government voting, specifically focusing on voter identity verification and tamper-proof counting.'
                },
                {
                    title: 'Role-Based Architecture',
                    description: 'Designed a hierarchical routing system and state management to handle complex permissions for Admins, Voters, and Observers.'
                },
                {
                    title: 'Interactive Prototyping',
                    description: 'Developed high-fidelity interfaces for the voting process to ensure accessibility and ease of use for diverse voter demographics.'
                },
                {
                    title: 'Integration & Stress Testing',
                    description: 'Connected frontend to high-security backend endpoints and performed load testing to ensure stability during peak voting hours.'
                }
            ],

            myContributions: [
                'Implemented multi-role authentication system with protected routes',
                'Built admin dashboard for election management and monitoring',
                'Developed real-time vote counting and results display',
                'Created voter interface with OTP verification',
                'Implemented role-based routing (Admin, Voter, Observer)',
                'Handled frontend API integration for all voting operations'
            ],

            technicalHighlights: [
                {
                    title: 'Role-Based Routing',
                    description: 'Implemented protected routes with role-based access control, ensuring voters, admins, and observers see only relevant interfaces.'
                },
                {
                    title: 'Real-Time Updates',
                    description: 'Integrated live vote counting and results display, updating dashboards in real-time as votes are cast.'
                },
                {
                    title: 'Form Validation',
                    description: 'Built comprehensive form validation for voter registration, login, and voting processes with clear error handling.'
                },
                {
                    title: 'API Integration',
                    description: 'Connected frontend to Django REST API for authentication, voter management, and vote submission.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Ensuring secure voter authentication',
                    solution: 'Implemented OTP-based verification system with session management and token-based authentication.'
                },
                {
                    challenge: 'Managing complex role-based access',
                    solution: 'Created a centralized routing structure with role checks and redirect logic for unauthorized access attempts.'
                },
                {
                    challenge: 'Real-time result updates',
                    solution: 'Integrated polling mechanism to fetch updated results without page refresh, with loading states and error handling.'
                }
            ],

            improvements: [
                'Add WebSocket integration for true real-time updates',
                'Implement progressive web app (PWA) features for offline capability',
                'Add comprehensive audit logging on the frontend',
                'Enhance accessibility features for voters with disabilities'
            ],

            technologies: ['React', 'React Router', 'Django REST API', 'Role-Based Access Control', 'OTP Authentication', 'Real-time Updates', 'Form Validation'],

            links: {
                live: null,
                github: 'https://github.com/Mustafa-Leonard/pwanivote',
                note: 'This is a government project - live demo not publicly available'
            }
        },

        infracred: {
            title: 'InfraCred',
            subtitle: 'Public Infrastructure Reporting Dashboard',
            year: '2026',
            status: 'Live',
            role: 'Frontend Developer',
            overview: 'Developed the authority dashboard for InfraCred, a public infrastructure issue reporting platform. Implemented role-based routing, frontend API integration, and live updates for tracking infrastructure problems.',

            methodology: [
                {
                    title: 'Requirement Gathering',
                    description: 'Worked with public agency stakeholders to define the workflow for infrastructure issue reporting and resolution tracking.'
                },
                {
                    title: 'System Design',
                    description: 'Architected the frontend to handle diverse media uploads (images, locations) and complex status synchronization.'
                },
                {
                    title: 'Dashboard Implementation',
                    description: 'Built the authority dashboard focusing on efficiency for field workers and clarity for management oversight.'
                },
                {
                    title: 'Continuous Feedback',
                    description: 'Iterated on the UI based on field reporting tests to improve mobile responsiveness and offline data handling.'
                }
            ],

            myContributions: [
                'Built authority dashboard with real-time issue tracking',
                'Implemented role-based routing for Citizens, Authorities, and Admins',
                'Handled frontend API integration for issue submission and updates',
                'Created live update system for issue status changes',
                'Developed issue categorization and routing interface',
                'Implemented responsive design for mobile field workers'
            ],

            technicalHighlights: [
                {
                    title: 'Authority Dashboard',
                    description: 'Built comprehensive dashboard for authorities to view, filter, and manage infrastructure issues with real-time status updates.'
                },
                {
                    title: 'Role-Based Pages',
                    description: 'Created distinct interfaces for citizens (reporting), authorities (management), and admins (system oversight).'
                },
                {
                    title: 'Live Updates',
                    description: 'Implemented live status updates and notifications when issues are assigned, updated, or resolved.'
                },
                {
                    title: 'API Integration',
                    description: 'Integrated with Django backend for issue CRUD operations, file uploads, and status management.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Managing complex routing logic',
                    solution: 'Created a routing algorithm that assigns issues to agencies based on category, location, and jurisdiction level.'
                },
                {
                    challenge: 'Handling image uploads',
                    solution: 'Implemented file upload with preview, validation, and progress indicators for issue evidence photos.'
                },
                {
                    challenge: 'Real-time status synchronization',
                    solution: 'Built polling system with optimistic updates and error recovery for status changes.'
                }
            ],

            improvements: [
                'Add map visualization for issue locations',
                'Implement advanced filtering and search',
                'Add analytics dashboard for issue trends',
                'Enhance mobile experience with offline support'
            ],

            technologies: ['React', 'React Router', 'Django REST API', 'Role-Based Routing', 'Live Updates', 'File Upload', 'Dashboard UI'],

            links: {
                live: null,
                github: 'https://github.com/Mustafa-Leonard/infracred',
                note: 'This is a civic platform - live demo not publicly available'
            }
        },

        furahashop: {
            title: 'FurahaShop',
            subtitle: 'E-commerce Platform',
            year: '2026',
            status: 'Prototype',
            role: 'Full-Stack Developer',
            overview: 'Built a full-featured e-commerce platform with product management, shopping cart, and order processing. Implemented both frontend and backend, demonstrating full-stack capabilities.',

            methodology: [
                {
                    title: 'Core Feature Identification',
                    description: 'Mapped out the typical e-commerce journey from discovery to checkout to define MVP requirements.'
                },
                {
                    title: 'Database & API Design',
                    description: 'Designed a normalized database schema in PostgreSQL and built RESTful APIs for products and orders.'
                },
                {
                    title: 'Frontend Development',
                    description: 'Implemented the frontend using React, with a focus on state management for the cart and responsive product displays.'
                },
                {
                    title: 'Full-Stack Integration',
                    description: 'Connected the React frontend to the Django backend, ensuring seamless data flow and real-time inventory updates via WebSockets.'
                }
            ],

            myContributions: [
                'Built product catalog with search and filtering',
                'Implemented shopping cart with real-time updates',
                'Created order management system',
                'Developed admin dashboard for inventory management',
                'Implemented customer authentication and profiles',
                'Built checkout flow with form validation'
            ],

            technicalHighlights: [
                {
                    title: 'State Management',
                    description: 'Implemented cart state management with persistence, handling add/remove/update operations.'
                },
                {
                    title: 'Form Handling',
                    description: 'Built complex checkout forms with validation, error handling, and multi-step flow.'
                },
                {
                    title: 'API Integration',
                    description: 'Connected frontend to Django REST API for products, cart, orders, and user management.'
                },
                {
                    title: 'Admin Dashboard',
                    description: 'Created admin interface for product CRUD, order management, and customer tracking.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Cart state synchronization',
                    solution: 'Implemented WebSocket connection for real-time cart updates across sessions and devices.'
                },
                {
                    challenge: 'Complex checkout flow',
                    solution: 'Built multi-step checkout with validation, error recovery, and progress tracking.'
                },
                {
                    challenge: 'Inventory management',
                    solution: 'Created real-time inventory tracking with low-stock alerts and automatic updates.'
                }
            ],

            improvements: [
                'Add payment gateway integration',
                'Implement product recommendations',
                'Add customer reviews and ratings',
                'Enhance search with autocomplete and filters'
            ],

            technologies: ['React', 'Django', 'REST API', 'WebSocket', 'State Management', 'Form Validation', 'E-commerce'],

            links: {
                live: null,
                github: 'https://github.com/Mustafa-Leonard/furahashop',
                note: 'This is a prototype - payment integration not yet implemented'
            }
        }
    };

    const project = projectsData[projectId];

    if (!project) {
        return <Navigate to="/projects" replace />;
    }

    return (
        <div className="project-detail">
            {/* Hero */}
            <section className="detail-hero">
                <div className="container">
                    <Link to="/projects" className="back-link">
                        ← Back to Case Studies
                    </Link>

                    <div className="detail-header">
                        <div className="detail-meta">
                            <span className="detail-year">{project.year}</span>
                            <span className="badge badge-success">{project.status}</span>
                        </div>
                        <h1 className="detail-title">{project.title}</h1>
                        <p className="detail-subtitle">{project.subtitle}</p>
                        <p className="detail-role">Role: {project.role}</p>
                    </div>
                </div>
            </section>

            {/* Overview */}
            <section className="section">
                <div className="container detail-container">
                    <div className="detail-section">
                        <h2 className="detail-section-title">Case Study Overview</h2>
                        <p className="detail-text">{project.overview}</p>
                    </div>

                    {/* Methodology */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Development Methodology</h2>
                        <div className="methodology-grid">
                            {project.methodology && project.methodology.map((step, index) => (
                                <div key={index} className="methodology-card">
                                    <span className="methodology-number">{index + 1}</span>
                                    <h3 className="methodology-title">{step.title}</h3>
                                    <p className="methodology-description">{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* My Contributions */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Detailed Contributions</h2>
                        <ul className="detail-list">
                            {project.myContributions.map((contribution, index) => (
                                <li key={index} className="detail-list-item">{contribution}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Technical Highlights */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Technical Highlights</h2>
                        <div className="highlights-grid">
                            {project.technicalHighlights.map((highlight, index) => (
                                <div key={index} className="highlight-card">
                                    <h3 className="highlight-title">{highlight.title}</h3>
                                    <p className="highlight-description">{highlight.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Key Challenges */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Challenges & Strategic Solutions</h2>
                        <div className="challenges-list">
                            {project.keyChallenges.map((item, index) => (
                                <div key={index} className="challenge-item">
                                    <div className="challenge-label">Challenge</div>
                                    <p className="challenge-text">{item.challenge}</p>
                                    <div className="challenge-label">Solution</div>
                                    <p className="challenge-text">{item.solution}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* What I'd Improve */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Strategic Improvements</h2>
                        <ul className="detail-list">
                            {project.improvements.map((improvement, index) => (
                                <li key={index} className="detail-list-item">{improvement}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Technologies */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Tech Stack</h2>
                        <div className="tech-tags">
                            {project.technologies.map((tech) => (
                                <span key={tech} className="badge badge-primary">{tech}</span>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Project Resources</h2>
                        <div className="project-links">
                            {project.links.github && (
                                <a
                                    href={project.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    View on GitHub →
                                </a>
                            )}
                            {project.links.live && (
                                <a
                                    href={project.links.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary"
                                >
                                    Live Demo →
                                </a>
                            )}
                        </div>
                        {project.links.note && (
                            <p className="project-note">
                                <strong>Note:</strong> {project.links.note}
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ProjectDetail;
