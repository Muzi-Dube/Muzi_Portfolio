import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioData';

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuBtnRef = useRef(null);

    useEffect(() => {
        if (!menuOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [menuOpen]);

    return (
        <header className="header">
            <div className="header-inner">
                <a href="#hero-section" className="brand" aria-label="Muzi Dube home">
                    <span className="brand-mark" aria-hidden="true">
                        {SITE_META.monogram}
                    </span>
                    <span className="brand-name">{SITE_META.fullName}</span>
                </a>

                <nav
                    className={`nav${menuOpen ? ' menu-open' : ''}`}
                    id="primary-navigation"
                    aria-label="Primary navigation"
                >
                    <ul className="nav-links">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="nav-link"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions">
                    <a href="#contact-section" className="contact-btn">
                        Contact Me
                    </a>
                    <button
                        ref={menuBtnRef}
                        className="menu-btn"
                        type="button"
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span className="menu-icon" aria-hidden="true">
                            <span />
                            <span />
                        </span>
                        <span className="menu-label">Menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
