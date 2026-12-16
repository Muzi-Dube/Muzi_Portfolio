import React from 'react';
import { SERVICES, TECH_STACK } from '../data/portfolioData';
import { CheckIcon } from './Icons';

export function Services() {
    return (
        <section className="services" id="services-section">
            <div className="container">
                <div className="section-heading">
                    <div>
                        <p className="section-kicker">[ How I Can Help ]</p>
                        <h2 className="services-header">My Services</h2>
                    </div>
                    <p className="section-lead">
                        Focused frontend solutions designed to make your digital presence faster, clearer, and unmistakably refined.
                    </p>
                </div>

                <div className="services-container">
                    <div className="service-options">
                        {SERVICES.map((service) => (
                            <article key={service.title} className="service glass-panel">
                                <div className="service-header">
                                    <div className="service-type">
                                        <h3>{service.title}</h3>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <ul className="option">
                                        {service.items.map((item) => (
                                            <li key={item}>
                                                <span className="check-badge" aria-hidden="true">
                                                    <CheckIcon />
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="tech-stack-container glass-panel">
                        <span className="tech-stack-label">Core Stack</span>
                        <div className="tech-stack-list">
                            {TECH_STACK.map((tech) => (
                                <div key={tech.id} className="tech-pill">
                                    <img src={tech.icon} alt="" aria-hidden="true" />
                                    <span>{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
