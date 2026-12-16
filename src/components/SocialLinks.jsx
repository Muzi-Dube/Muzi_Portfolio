import React from 'react';
import { SITE_META } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

export function SocialLinks({ className = 'social-links', ariaLabel }) {
    return (
        <div className={className} aria-label={ariaLabel}>
            <a
                href={`mailto:${SITE_META.email}`}
                className="social-link"
                aria-label="Email Muzi Dube"
                title="Email"
            >
                <MailIcon />
            </a>
            <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub profile"
                title="GitHub"
            >
                <GitHubIcon />
            </a>
            <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn profile"
                title="LinkedIn"
            >
                <LinkedInIcon />
            </a>
        </div>
    );
}
