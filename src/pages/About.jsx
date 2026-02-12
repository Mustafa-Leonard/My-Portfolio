import { Link } from 'react-router-dom';
import './About.css';

function About() {
    const skills = [
        {
            category: 'Frontend Development',
            items: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'React Router', 'Responsive Design']
        },
        {
            category: 'State & Data Management',
            items: ['API Integration', 'REST APIs', 'Real-time Updates', 'Form Handling', 'Data Validation']
        },
        {
            category: 'Architecture & Patterns',
            items: ['Role-Based Access Control', 'Protected Routes', 'Component Architecture', 'Error Handling', 'Loading States']
        },
        {
            category: 'Backend (Supporting)',
            items: ['Django', 'Python', 'PostgreSQL', 'WebSocket', 'REST Framework']
        }
    ];

    const values = [
        {
            title: 'Clean, Maintainable Code',
            description: 'I believe in writing code that other developers can understand and build upon. Clear naming, consistent patterns, and proper documentation matter.'
        },
        {
            title: 'User-Centered Design',
            description: 'Every technical decision should serve the end user. I focus on building interfaces that are intuitive, accessible, and performant.'
        },
        {
            title: 'Thoughtful Architecture',
            description: 'Good architecture prevents problems before they happen. I invest time in planning routing structures, state management, and error handling upfront.'
        },
        {
            title: 'Continuous Learning',
            description: 'Technology evolves rapidly. I stay current with best practices, new patterns, and emerging tools to deliver modern solutions.'
        }
    ];

    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <h1 className="page-title">About Me</h1>
                    <p className="page-description">
                        Frontend Engineer focused on building robust, user-centered applications
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container about-container">
                    {/* Introduction */}
                    <div className="about-section">
                        <h2 className="about-section-title">What I Build</h2>
                        <div className="about-content">
                            <p className="about-text">
                                I'm Leonard Lewa, a frontend engineer specializing in <strong>dashboards,
                                    multi-role systems, and civic/institutional platforms</strong>. I focus on creating robust frontend architectures
                                where role-based routing, real-time data integration, and intuitive user experiences are critical.
                            </p>
                            <p className="about-text">
                                My approach to development is centered on building complex, multi-role applications for institutional platforms.
                                I've built voting systems for county governments, infrastructure reporting
                                platforms for public agencies, and e-commerce solutions with real-time inventory.
                            </p>
                            <p className="about-text">
                                These projects go beyond standard UI work—they require thoughtful routing structures,
                                proper error handling, secure authentication flows, and reliable API integration to handle
                                sensitive data and complex user workflows.
                            </p>
                        </div>
                    </div>

                    {/* What I Care About */}
                    <div className="about-section">
                        <h2 className="about-section-title">What I Care About in Software</h2>
                        <div className="values-grid">
                            {values.map((value, index) => (
                                <div key={index} className="value-card">
                                    <h3 className="value-title">{value.title}</h3>
                                    <p className="value-description">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills */}
                    <div className="about-section">
                        <h2 className="about-section-title">Technical Skills</h2>
                        <div className="skills-grid">
                            {skills.map((skillGroup, index) => (
                                <div key={index} className="skill-group">
                                    <h3 className="skill-category">{skillGroup.category}</h3>
                                    <ul className="skill-list">
                                        {skillGroup.items.map((skill, idx) => (
                                            <li key={idx} className="skill-item">{skill}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* What I'm Looking For */}
                    <div className="about-section">
                        <h2 className="about-section-title">What Type of Team I Want to Join</h2>
                        <div className="about-content">
                            <p className="about-text">
                                I'm looking for a team that values:
                            </p>
                            <ul className="about-list">
                                <li className="about-list-item">
                                    <strong>Code quality over speed</strong> — Teams that invest in doing things right,
                                    not just fast.
                                </li>
                                <li className="about-list-item">
                                    <strong>Meaningful products</strong> — Applications that solve real problems for
                                    real users, especially in civic tech, healthcare, education, or finance.
                                </li>
                                <li className="about-list-item">
                                    <strong>Collaborative culture</strong> — Environments where code reviews are learning
                                    opportunities and knowledge sharing is encouraged.
                                </li>
                                <li className="about-list-item">
                                    <strong>Growth opportunities</strong> — Teams that support professional development
                                    and encourage exploring new technologies.
                                </li>
                            </ul>
                            <p className="about-text">
                                I thrive in environments where frontend engineering is treated as a craft, not just
                                a means to an end. If you're building complex applications that require thoughtful
                                architecture and attention to detail, I'd love to connect.
                            </p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="about-cta">
                        <h2 className="about-cta-title">Let's Work Together</h2>
                        <p className="about-cta-text">
                            Interested in collaborating or have a project in mind?
                        </p>
                        <Link to="/contact" className="btn btn-primary">
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;
