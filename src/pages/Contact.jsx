import { useState } from 'react';
import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.subject.trim()) {
            newErrors.subject = 'Subject is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setIsSubmitting(true);
        setSubmitStatus(null);

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setSubmitStatus('success');
            setIsSubmitting(false);
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        }, 1500);
    };

    const contactMethods = [
        {
            icon: '📧',
            title: 'Email',
            value: 'leonardlewa372@gmail.com',
            link: 'mailto:leonardlewa372@gmail.com'
        },
        {
            icon: '💼',
            title: 'GitHub',
            value: 'github.com/Mustafa-Leonard',
            link: 'https://github.com/Mustafa-Leonard'
        },
        {
            icon: '🔗',
            title: 'LinkedIn',
            value: 'linkedin.com/in/leonardlewa',
            link: 'https://linkedin.com/in/leonardlewa'
        }
    ];

    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <h1 className="page-title">Get in Touch</h1>
                    <p className="page-description">
                        I'm always open to discussing new opportunities, collaborations, or just chatting about frontend development.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Methods */}
                        <div className="contact-info">
                            <h2 className="contact-info-title">Contact Information</h2>
                            <p className="contact-info-text">
                                Feel free to reach out through any of these channels. I typically respond within 24 hours.
                            </p>

                            <div className="contact-methods">
                                {contactMethods.map((method, index) => (
                                    <a
                                        key={index}
                                        href={method.link}
                                        target={method.link.startsWith('http') ? '_blank' : undefined}
                                        rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="contact-method"
                                    >
                                        <span className="contact-method-icon">{method.icon}</span>
                                        <div className="contact-method-content">
                                            <div className="contact-method-title">{method.title}</div>
                                            <div className="contact-method-value">{method.value}</div>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            <div className="availability-card">
                                <h3 className="availability-title">Current Availability</h3>
                                <p className="availability-status">
                                    <span className="status-indicator"></span>
                                    Open to opportunities
                                </p>
                                <p className="availability-text">
                                    I'm currently looking for frontend engineering roles where I can work on
                                    complex, meaningful applications with a talented team.
                                </p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-container">
                            <h2 className="contact-form-title">Send a Message</h2>

                            {submitStatus === 'success' && (
                                <div className="alert alert-success">
                                    <strong>Message sent!</strong> Thank you for reaching out. I'll get back to you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form" noValidate>
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">
                                        Name <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={`form-input ${errors.name ? 'error' : ''}`}
                                        placeholder="Your name"
                                    />
                                    {errors.name && <span className="error-message">{errors.name}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">
                                        Email <span className="required">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`form-input ${errors.email ? 'error' : ''}`}
                                        placeholder="your.email@example.com"
                                    />
                                    {errors.email && <span className="error-message">{errors.email}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject" className="form-label">
                                        Subject <span className="required">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className={`form-input ${errors.subject ? 'error' : ''}`}
                                        placeholder="What's this about?"
                                    />
                                    {errors.subject && <span className="error-message">{errors.subject}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">
                                        Message <span className="required">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={`form-textarea ${errors.message ? 'error' : ''}`}
                                        placeholder="Tell me about your project or opportunity..."
                                        rows="6"
                                    />
                                    {errors.message && <span className="error-message">{errors.message}</span>}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-submit"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Contact;
