import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [trackOffset, setTrackOffset] = useState(0);
    const [enableTransition, setEnableTransition] = useState(false);

    const viewportRef = useRef(null);
    const cardRefs = useRef([]);
    const pointerStartXRef = useRef(null);

    const isMobilePreview = useMediaQuery('(max-width: 760px)');
    const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0];
    const previewSrc = isMobilePreview ? activeProject.previewImgPhone : activeProject.previewImg;

    const updateTrackOffset = useCallback(() => {
        const viewport = viewportRef.current;
        const activeCard = cardRefs.current[activeIndex];
        if (!viewport || !activeCard) return;

        const nextOffset =
            viewport.clientWidth / 2 - (activeCard.offsetLeft + activeCard.offsetWidth / 2);
        setTrackOffset(nextOffset);
    }, [activeIndex]);

    useLayoutEffect(() => {
        updateTrackOffset();
    }, [updateTrackOffset]);

    useEffect(() => {
        const frameId = requestAnimationFrame(() => {
            setEnableTransition(true);
        });

        const viewport = viewportRef.current;
        if (!viewport || typeof ResizeObserver === 'undefined') {
            return () => cancelAnimationFrame(frameId);
        }

        const observer = new ResizeObserver(() => {
            updateTrackOffset();
        });
        observer.observe(viewport);

        return () => {
            cancelAnimationFrame(frameId);
            observer.disconnect();
        };
    }, [updateTrackOffset]);

    const goPrev = () => {
        setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
    };

    const goNext = () => {
        setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    };

    const handleKeyDown = (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            goPrev();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            goNext();
        }
    };

    const handlePointerDown = (event) => {
        pointerStartXRef.current = event.clientX;
    };

    const handlePointerUp = (event) => {
        if (pointerStartXRef.current === null) return;
        const deltaX = event.clientX - pointerStartXRef.current;
        pointerStartXRef.current = null;

        if (Math.abs(deltaX) < 42) return;
        if (deltaX < 0) {
            goNext();
        } else {
            goPrev();
        }
    };

    return (
        <section className="projects" id="projects-section">
            <div className="container">
                <div className="section-heading">
                    <div>
                        <p className="section-kicker">[ Selected Work ]</p>
                        <h2 className="projects-header">Featured Projects</h2>
                    </div>
                    <p className="section-lead">
                        A curated showcase of web applications and corporate concepts engineered for clarity, speed, and polish.
                    </p>
                </div>

                <div className="projects-showcase">
                    <div className="project-feature">
                        <div className="project-details">
                            <div className="viewer-project-meta">
                                <span className="project-category">{activeProject.category}</span>
                            </div>
                            <h3 className="project-desc-name">{activeProject.name}</h3>
                            <p className="description">{activeProject.description}</p>

                            <div className="viewer-actions">
                                <div className="carousel-nav-group" aria-label="Project navigation">
                                    <button
                                        type="button"
                                        className="carousel-nav-btn"
                                        aria-label="Previous project"
                                        onClick={goPrev}
                                    >
                                        <ArrowLeftIcon />
                                    </button>
                                    <button
                                        type="button"
                                        className="carousel-nav-btn"
                                        aria-label="Next project"
                                        onClick={goNext}
                                    >
                                        <ArrowRightIcon />
                                    </button>
                                </div>

                                <a
                                    href={activeProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="view-project-btn"
                                >
                                    <span>Visit Site</span>
                                    <ArrowUpRightIcon />
                                </a>
                            </div>
                        </div>

                        <div className={`preview-image-container${isMobilePreview ? ' is-mobile-preview' : ''}`}>
                            <img
                                key={`${activeProject.id}-${isMobilePreview ? 'mobile' : 'desktop'}`}
                                src={previewSrc}
                                alt={`${activeProject.name} preview`}
                                width="1000"
                                height="560"
                                className={`preview-image${isMobilePreview ? ' is-mobile-preview' : ''}`}
                            />
                        </div>
                    </div>

                    <div
                        className="project-carousel"
                        role="region"
                        aria-label="Featured projects carousel"
                        onKeyDown={handleKeyDown}
                    >
                        <div className="project-carousel-layout">
                            <div className="project-count" role="status" aria-live="polite">
                                <span className="project-count-current">
                                    {String(activeIndex + 1).padStart(2, '0')}
                                </span>
                                <span className="project-count-total">
                                    / {String(PROJECTS.length).padStart(2, '0')}
                                </span>
                            </div>

                            <div
                                className="project-carousel-content"
                            >
                                <div
                                    ref={viewportRef}
                                    className="project-carousel-viewport"
                                    onPointerDown={handlePointerDown}
                                    onPointerUp={handlePointerUp}
                                    onPointerCancel={() => {
                                        pointerStartXRef.current = null;
                                    }}
                                >
                                    <div
                                        className={`project-carousel-track${enableTransition ? ' has-transition' : ''}`}
                                        style={{ transform: `translate3d(${trackOffset}px, 0, 0)` }}
                                    >
                                        {PROJECTS.map((project, index) => {
                                            const distance = Math.abs(index - activeIndex);
                                            const isActive = distance === 0;
                                            const stateClass = isActive
                                                ? 'is-active'
                                                : distance === 1
                                                  ? 'is-adjacent'
                                                  : 'is-distant';

                                            return (
                                                <button
                                                    key={project.id}
                                                    ref={(el) => {
                                                        cardRefs.current[index] = el;
                                                    }}
                                                    type="button"
                                                    className={`project-card ${stateClass}`}
                                                    aria-pressed={isActive}
                                                    onClick={() => setActiveIndex(index)}
                                                >
                                                    <div className="project-thumbnail">
                                                        <img
                                                            src={project.thumbnail}
                                                            alt={`${project.name} thumbnail`}
                                                            width="72"
                                                            height="64"
                                                        />
                                                    </div>
                                                    <div className="thumbnail-title">
                                                        <span className="thumbnail-category">{project.category}</span>
                                                        <p className="thumbnail-name">{project.name}</p>
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="carousel-dots" role="tablist" aria-label="Select project slide">
                                    {PROJECTS.map((project, index) => {
                                        const isActive = index === activeIndex;
                                        return (
                                            <button
                                                key={project.id}
                                                type="button"
                                                role="tab"
                                                aria-selected={isActive}
                                                aria-label={`Show ${project.name}`}
                                                className={`carousel-dot${isActive ? ' is-active' : ''}`}
                                                onClick={() => setActiveIndex(index)}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
