import React from 'react';
import { SITE_META } from '../data/portfolioData';
import { ArrowRightIcon, EyeIcon } from './Icons';
import { SocialLinks } from './SocialLinks';

export function Hero() {
    return (
        <section className="hero" id="hero-section">
            <div className="hero-ambient" aria-hidden="true" />
            <div className="container hero-grid">
                <div className="introduction-container">
                    <div className="owner-image-stage">
                        <span className="owner-image-echo owner-image-echo--farthest" aria-hidden="true" />
                        <span className="owner-image-echo owner-image-echo--far" aria-hidden="true" />
                        <span className="owner-image-echo owner-image-echo--middle" aria-hidden="true" />
                        <span className="owner-image-echo owner-image-echo--near" aria-hidden="true" />
                        <div className="owner-image-flight">
                            <div className="owner-image-container">
                                <img
                                    src={SITE_META.portrait}
                                    alt={SITE_META.fullName}
                                    width="240"
                                    height="240"
                                    className="owner-image"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="owner-info-container">
                        <p className="hero-eyebrow">{SITE_META.availability}</p>
                        <h1 className="owner-name">
                            <span className="name">{SITE_META.firstName}</span>
                            <span className="surname">{SITE_META.lastName}</span>
                        </h1>
                        <h2 className="owner-title">
                            <span className="first-word">{SITE_META.roleFirstWord}</span>
                            <span className="last-word">{SITE_META.roleLastWord}</span>
                        </h2>
                    </div>
                </div>

                <div className="introductory-container">
                    <div className="introductory-paragraph-container">
                        <p className="introductory-kicker">{SITE_META.introKicker}</p>
                        <p className="introductory-paragraph">{SITE_META.introSummary}</p>
                    </div>

                    <div className="hero-contact-info">
                        <SocialLinks ariaLabel="Social links" />

                        <div className="call-to-action-container">
                            <a href="#contact-section" className="hire-me-btn">
                                <span>Hire Me</span>
                                <ArrowRightIcon />
                            </a>
                            <a href="#projects-section" className="view-projects-btn">
                                <span>View Projects</span>
                                <EyeIcon />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
