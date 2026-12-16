import React, { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE_META } from '../data/portfolioData';

export function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const menuBtnRef = useRef(null);

    useEffect(() => {
        let frameId = null;

        const updateProgress = () => {
            if (frameId !== null) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = null;
                const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
                const scrolled = Math.max(0, window.scrollY);
                const progress =
                    scrollableHeight > 0
                        ? Math.min(100, Math.round((scrolled / scrollableHeight) * 100))
                        : 0;
                setScrollProgress(progress);
            });
        };

        updateProgress();
        window.addEventListener('scroll', updateProgress, { passive: true });
        window.addEventListener('resize', updateProgress);

        const resizeObserver =
            typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateProgress) : null;
        resizeObserver?.observe(document.documentElement);

        return () => {
            window.removeEventListener('scroll', updateProgress);
            window.removeEventListener('resize', updateProgress);
            resizeObserver?.disconnect();
            if (frameId !== null) window.cancelAnimationFrame(frameId);
        };
    }, []);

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
            <div
                className="scroll-progress"
                role="progressbar"
                aria-label="Page scroll progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={scrollProgress}
            >
                <span
                    className="scroll-progress-bar"
                    style={{ transform: `scaleX(${scrollProgress / 100})` }}
                />
            </div>
        </header>
    );
}
