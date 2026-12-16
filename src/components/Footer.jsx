import React from 'react';
import { SITE_META } from '../data/portfolioData';

export function Footer() {
    return (
        <footer className="footer" id="footer-section">
            <div className="container copyright-info-container">
                <p className="copyright-info">Copyright &copy; 2026. All Rights Reserved.</p>
                <p className="pty-info">Pty {SITE_META.fullName}</p>
            </div>
        </footer>
    );
}
