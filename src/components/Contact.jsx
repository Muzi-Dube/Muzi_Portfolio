import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { SITE_META } from '../data/portfolioData';
import { SocialLinks } from './SocialLinks';

const EMAILJS_PUBLIC_KEY = 'G2e_8M6-EFRJlx2Ha';
const EMAILJS_SERVICE_ID = 'service_tig1kpp';
const EMAILJS_TEMPLATE_ID = 'template_eiywkfa';

export function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (status === 'sent' || status === 'error') {
            setStatus('idle');
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus('sending');

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                },
                { publicKey: EMAILJS_PUBLIC_KEY }
            );
            setFormData({ name: '', email: '', message: '' });
            setStatus('sent');
        } catch {
            setStatus('error');
        }
    };

    const buttonLabel =
        status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message Sent' : 'Send Message';

    return (
        <section className="contact" id="contact-section">
            <div className="container contact-container">
                <div className="contact-header-container">
                    <p className="section-kicker">[ Start a Conversation ]</p>
                    <h2 className="contact-header">Get In Touch</h2>
                    <p className="contact-subtitle">
                        Have a project in mind or looking to elevate your business website? Send a message and I will respond promptly.
                    </p>
                </div>

                <div className="contact-form-and-links glass-panel">
                    <div className="form-container">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-field">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="e.g. Michael"
                                    required
                                    className="contact-input"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="e.g. michael@company.com"
                                    required
                                    className="contact-input"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Your Message..."
                                    required
                                    className="contact-textarea"
                                />
                            </div>
                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="send-message-btn"
                                    disabled={status === 'sending' || status === 'sent'}
                                >
                                    {buttonLabel}
                                </button>
                                {status === 'sent' && (
                                    <p className="form-status form-status--success" role="status">
                                        Thank you — your message has been delivered.
                                    </p>
                                )}
                                {status === 'error' && (
                                    <p className="form-status form-status--error" role="alert">
                                        Failed to send your message. Please try again later.
                                    </p>
                                )}
                            </div>
                        </form>
                    </div>

                    <aside className="contact-info" aria-label="Direct contact details">
                        <div className="contact-option-container">
                            <span className="contact-option">Email</span>
                            <a href={`mailto:${SITE_META.email}`} className="email-link">
                                {SITE_META.email}
                            </a>
                        </div>

                        <div className="contact-option-container">
                            <span className="contact-option">Phone</span>
                            <a href={SITE_META.phoneHref} className="phone-link">
                                {SITE_META.phoneDisplay}
                            </a>
                        </div>

                        <div className="follow-me-container">
                            <span className="contact-option">Follow Me</span>
                            <SocialLinks className="social-links-container" ariaLabel="Follow links" />
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}
