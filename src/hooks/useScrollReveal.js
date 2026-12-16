import { useEffect } from 'react';

const REVEAL_SELECTORS = [
    '.section-heading',
    '.project-feature',
    '.project-carousel',
    '.about-info-container',
    '.service',
    '.tech-stack-container',
    '.contact-header-container',
    '.contact-form-and-links',
    '.footer .copyright-info-container',
];

/**
 * Animates sections into view when scrolled into the viewport while respecting reduced-motion preferences.
 */
export function useScrollReveal() {
    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || !('IntersectionObserver' in window)) return undefined;

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('is-visible');
                    currentObserver.unobserve(entry.target);
                });
            },
            {
                threshold: 0.05,
                rootMargin: '0px 0px -16px 0px',
            }
        );

        REVEAL_SELECTORS.forEach((selector) => {
            document.querySelectorAll(selector).forEach((element, index) => {
                const rect = element.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.98) {
                    element.classList.add('is-visible');
                    return;
                }
                element.style.setProperty('--reveal-delay', `${Math.min(index * 65, 220)}ms`);
                element.classList.add('scroll-reveal');
                observer.observe(element);
            });
        });

        return () => observer.disconnect();
    }, []);
}
