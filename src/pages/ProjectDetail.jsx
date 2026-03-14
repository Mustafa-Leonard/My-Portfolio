import { useParams, Link, Navigate } from 'react-router-dom';
import './ProjectDetail.css';

function ProjectDetail() {
    const { projectId } = useParams();

    const projectsData = {
        deenflow: {
            title: 'DeenFlow',
            subtitle: 'Islamic Community Management Platform',
            year: '2026',
            status: 'Live',
            role: 'Lead Frontend Developer',
            overview: 'DeenFlow is a comprehensive community management system designed for Islamic institutions. It features a member dashboard, academy management with lesson tracking, integrated Quran player, and an administrative panel for masjid operations.',

            methodology: [
                {
                    title: 'Community Needs Analysis',
                    description: 'Conducted interviews with masjid administrators to identify bottleneck in member management and student tracking.'
                },
                {
                    title: 'Modular System Design',
                    description: 'Architected the frontend into clear domains: Academy, Community, and Admin, ensuring clean separation of concerns.'
                },
                {
                    title: 'API First Integration',
                    description: 'Leveraged Supabase for real-time data flow, handling everything from lesson progress to sanctuary incident reporting.'
                },
                {
                    title: 'UX Refinement',
                    description: 'Implemented a premium Islamic design system with Lucide icons and thoughtful accessibility for diverse age groups.'
                }
            ],

            myContributions: [
                'Designed and implemented the core role-based navigation system',
                'Developed the Academy module with lesson progress tracking',
                'Integrated a third-party Quran API with a custom audio player',
                'Built the administrative dashboard for member and donation management',
                'Implemented real-time incident reporting and status tracking',
                'Optimized the application for performance and mobile responsiveness'
            ],

            technicalHighlights: [
                {
                    title: 'Real-time State Management',
                    description: 'Used React state and hooks integrated with Supabase listeners for instant UI updates without page reloads.'
                },
                {
                    title: 'Custom Audio Integration',
                    description: 'Built a robust audio player for Quran recitations with playback controls and progress synchronization.'
                },
                {
                    title: 'Complex Form Architecture',
                    description: 'Developed dynamic forms for member registration and donation handling with comprehensive validation.'
                },
                {
                    title: 'Responsive Design System',
                    description: 'Created a proprietary CSS utility system to handle complex layouts across all device sizes.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Handling complex audio synchronization',
                    solution: 'Implemented a centered state for audio management, allowing users to browse the app while listening uninterrupted.'
                },
                {
                    challenge: 'Managing multi-role dashboard complexity',
                    solution: 'Created a modular component architecture where interfaces are dynamically assembled based on user permissions.'
                },
                {
                    challenge: 'Performance with large data lists',
                    solution: 'Applied virtualization techniques and optimized API queries to ensure smooth scrolling in the directory.'
                }
            ],

            improvements: [
                'Integrate AI-powered search for the Quran and Academy modules',
                'Implement Progressive Web App (PWA) features for offline reading',
                'Add multi-language support (Arabic, Swahili, English)',
                'Enhance data visualization for administration analytics'
            ],

            technologies: ['React', 'Supabase', 'Lucide React', 'React Router', 'CSS3', 'API Integration', 'Formik'],

            links: {
                live: 'https://deenflow.vercel.app',
                github: 'https://github.com/Mustafa-Leonard/DeenFlow',
                note: 'Live site requires authorized member login for full access.'
            }
        },

        pefa: {
            title: 'Revival Fire PEFA',
            subtitle: 'Church Management & Live Service Platform',
            year: '2026',
            status: 'Live',
            role: 'Frontend Architect',
            overview: 'Revival Fire is a specialized church management system for PEFA Church. It bridges the gap between physical and digital worship by integrating live streaming, ministry management, and member connection tools.',

            methodology: [
                {
                    title: 'Digital Worship Discovery',
                    description: 'Analyzed church workflow to integrate live stream services directly into the member experience.'
                },
                {
                    title: 'Ministry-Centric Design',
                    description: 'Built independent paths for different ministries (Youth, Women, Men) within a unified platform.'
                },
                {
                    title: 'Real-time Engagement',
                    description: 'Implemented live status indicators and real-time announcements to keep the congregation connected.'
                },
                {
                    title: 'Secure Donor Tracking',
                    description: 'Focused on high-trust interfaces for tithe and offering management with clear reporting.'
                }
            ],

            myContributions: [
                'Architected the entire frontend layout using a sidebar-centric design',
                'Integrated external live streaming services with custom UI overlays',
                'Built the ministry management module for departmental coordination',
                'Implemented the donations and financial reporting interface',
                'Developed a real-time notification system for church announcements',
                'Managed the deployment pipeline on Vercel'
            ],

            technicalHighlights: [
                {
                    title: 'Dynamic Sidebar Navigation',
                    description: 'Engineered a context-aware sidebar that adapts based on the active ministry or member status.'
                },
                {
                    title: 'Video Stream Integration',
                    description: 'Seamlessly embedded live video feeds with custom interactive components for engagement.'
                },
                {
                    title: 'Clean Architecture',
                    description: 'Maintained a strict component directory structure to support rapid scaling of ministry features.'
                },
                {
                    title: 'Optimistic UI Updates',
                    description: 'Implemented optimistic updates for social interactions to ensure a lag-free user experience.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Merging multiple ministry requirements',
                    solution: 'Developed a theme-based interface that subtlely changes accents while maintaining core system consistency.'
                },
                {
                    challenge: 'Reliable Live Stream Display',
                    description: 'Used specialized players that handle varying bandwidths and fall back gracefully.'
                }
            ],

            improvements: [
                'Implement an in-app messaging system for ministry groups',
                'Add an interactive digital Bible with annotation features',
                'Develop automated sermon transcription using AI',
                'Enhance event management with digital ticketing'
            ],

            technologies: ['React', 'Firebase', 'Vite', 'CSS Modules', 'React Router', 'Video.js'],

            links: {
                live: 'https://revivalfire-pefa.vercel.app',
                github: 'https://github.com/Mustafa-Leonard/RevivalFire-PEFA',
                note: 'Platform is specifically optimized for PEFA Church members.'
            }
        },

        medisphere: {
            title: 'MediSphere',
            subtitle: 'AI-Powered Pharmacy Platform',
            year: '2026',
            status: 'Production',
            role: 'Lead Developer',
            overview: 'MediSphere is a next-generation pharmacy platform that uses AI to automate health services. It features a modern medicine catalog, prescription management, and a specialized admin panel for inventory and analytics.',

            methodology: [
                {
                    title: 'Healthcare UX Analysis',
                    description: 'Studied pharmacist and patient workflows to minimize clicks for critical medicine searches.'
                },
                {
                    title: 'AI Integration Strategy',
                    description: 'Embedded AI insights directly into the admin dashboard for automated stock prediction.'
                },
                {
                    title: 'Regulatory Compliance Design',
                    description: 'Ensured interfaces handle sensitive patient data with appropriate privacy considerations.'
                },
                {
                    title: 'Scalable Inventory Logic',
                    description: 'Built a robust frontend logic for handling thousands of SKUs and real-time stock levels.'
                }
            ],

            myContributions: [
                'Developed the AI Insights dashboard for stock and sales analysis',
                'Built the modern medicine catalog with advanced filtering',
                'Implemented the automated prescription management system',
                'Created the unified admin command center for pharmacy operations',
                'Designed the system-wide modern dark healthcare theme',
                'Optimized the search engine for medical terminology'
            ],

            technicalHighlights: [
                {
                    title: 'AI Dashboard Integration',
                    description: 'Connected frontend charts to machine learning endpoints for predictive inventory analytics.'
                },
                {
                    title: 'High-Performance Catalog',
                    description: 'Used advanced search and filtering logic to handle large inventories with zero lag.'
                },
                {
                    title: 'Modern Admin UI',
                    description: 'Refined the admin experience using a sidebar-based layout with deep-linking support.'
                },
                {
                    title: 'Interactive Data Viz',
                    description: 'Implemented Recharts for visualizing complex pharmacy data and sales trends.'
                }
            ],

            keyChallenges: [
                {
                    challenge: 'Managing heavy healthcare data',
                    solution: 'Implemented granular loading states and data pre-fetching for commonly accessed medicine profiles.'
                },
                {
                    challenge: 'Designing for high-pressure environments',
                    solution: 'Focused on high-contrast UI and keyboard shortcuts for rapid pharmacy data entry.'
                }
            ],

            improvements: [
                'Add integrated telehealth video consultations',
                'Implement automated regulatory reporting tools',
                'Develop a mobile app for patient prescription tracking',
                'Integrate with national insurance providers'
            ],

            technologies: ['React', 'Tailwind CSS', 'Recharts', 'Supabase', 'Framer Motion', 'AI APIs'],

            links: {
                live: 'https://medisphere-ai.vercel.app',
                github: 'https://github.com/Mustafa-Leonard/MediSphere',
                note: 'Admin sections require specialized pharmacy credentials.'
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
                        ← Back to Projects
                    </Link>

                    <div className="detail-header">
                        <div className="detail-meta">
                            <span className="detail-year">{project.year}</span>
                            <span className={`badge badge-${project.status === 'Live' ? 'success' : 'primary'}`}>
                                {project.status}
                            </span>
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
                        <h2 className="detail-section-title">Process & Methodology</h2>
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
                        <h2 className="detail-section-title">Key Contributions</h2>
                        <div className="contributions-grid">
                            <ul className="detail-list">
                                {project.myContributions.map((contribution, index) => (
                                    <li key={index} className="detail-list-item">{contribution}</li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Technical Highlights */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Technical Deep Dive</h2>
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
                        <h2 className="detail-section-title">Challenges & Solutions</h2>
                        <div className="challenges-grid">
                            {project.keyChallenges.map((item, index) => (
                                <div key={index} className="challenge-item">
                                    <div className="challenge-header">
                                        <span className="challenge-badge">Challenge</span>
                                        <p className="challenge-text">{item.challenge}</p>
                                    </div>
                                    <div className="solution-header">
                                        <span className="solution-badge">Solution</span>
                                        <p className="solution-text">{item.solution || item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Technologies */}
                    <div className="detail-section">
                        <h2 className="detail-section-title">Technology Stack</h2>
                        <div className="tech-tags">
                            {project.technologies.map((tech) => (
                                <span key={tech} className="tech-tag">{tech}</span>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="detail-section detail-links-section">
                        <div className="project-links">
                            {project.links.github && (
                                <a
                                    href={project.links.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary"
                                >
                                    GitHub Repository
                                </a>
                            )}
                            {project.links.live && (
                                <a
                                    href={project.links.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-secondary"
                                >
                                    View Live Project
                                </a>
                            )}
                        </div>
                        {project.links.note && (
                            <p className="project-note">
                                <strong>* Note:</strong> {project.links.note}
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ProjectDetail;
