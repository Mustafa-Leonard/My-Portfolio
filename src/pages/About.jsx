import { Link } from 'react-router-dom';
import './About.css';

function About() {
    const skills = [
        {
            category: 'Frontend Development',
            items: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'TypeScript', 'Vite', 'Responsive Design']
        },
        {
            category: 'Backend & Integration',
            items: ['Supabase', 'Firebase', 'API Integration', 'REST APIs', 'Real-time Updates', 'AI Integration']
        },
        {
            category: 'Architecture & Patterns',
            items: ['Role-Based Access Control', 'Protected Routes', 'Component Architecture', 'State Management', 'Error Handling']
        },
        {
            category: 'Tools & Styling',
            items: ['Tailwind CSS', 'Git', 'Vercel/Netlify', 'Figma', 'UI/UX Design Principles']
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
                        Frontend Developer focused on building modern, robust web interfaces.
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
                                I'm Leonard Lewa, a frontend developer specializing in <strong>modern web interfaces,
                                    community platforms, and healthcare systems</strong>. I focus on creating robust frontend applications
                                where real-time data integration, AI capabilities, and intuitive user experiences are critical.
                            </p>
                            <p className="about-text">
                                My approach to development is centered on building complex, multi-role applications.
                                I've built Islamic community management systems with Quran integration, church management platforms
                                with integrated live streams, and AI-powered pharmacy solutions.
                            </p>
                            <p className="about-text">
                                These projects go beyond standard UI work—they require thoughtful routing structures,
                                proper state management, secure authentication flows, and reliable API integration to handle
                                sensitive data and complex user workflows.
                            </p>
                        </div>
                    </div>

                    {/* What I Care About */}
                    <div className="about-section">
                        <h2 className="about-section-title">Engineering Values</h2>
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

                    {/* CTA */}
                    <div className="about-cta">
                        <h2 className="about-cta-title">Let's Work Together</h2>
                        <p className="about-cta-text">
                            Interested in collaborating or have a project in mind? I'm always open to discussing new opportunities.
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
