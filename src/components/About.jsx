import React from 'react';
import { ABOUT_PARAGRAPHS, ABOUT_PILLARS } from '../data/portfolioData';

export function About() {
    return (
        <section className="about" id="about-me-section">
            <div className="container about-content-container">
                <div className="about-info-container glass-panel">
                    <p className="section-kicker">[ A Little About Me ]</p>
                    <h2 className="about-header">About Me</h2>
                    <div className="about-paragraph-container">
                        {ABOUT_PARAGRAPHS.map((paragraph) => (
                            <p key={paragraph} className="about-paragraph">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                    <div className="about-pillars">
                        {ABOUT_PILLARS.map((pillar) => (
                            <div key={pillar.title} className="pillar-item">
                                <span className="pillar-title">{pillar.title}</span>
                                <span className="pillar-desc">{pillar.description}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
