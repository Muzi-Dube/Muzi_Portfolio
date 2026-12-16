import muziPortrait from '../../assets/muzi.jpeg';

import icyouThumbnail from '../../assets/icyou-thumbnail.webp';
import icyouPreview from '../../assets/icyou-preview.png';
import icyouPreviewPhone from '../../assets/icyou-preview-phone.jpg';

import madisonThumbnail from '../../assets/MD-thumbnail.webp';
import madisonPreview from '../../assets/MD-preview.webp';
import madisonPreviewPhone from '../../assets/MD-preview-phone.webp';

import gradexThumbnail from '../../assets/gradex-thumbnail.webp';
import gradexPreview from '../../assets/gradex-preview.png';
import gradexPreviewPhone from '../../assets/gradex-preview-phone.jpg';

import dentalzThumbnail from '../../assets/dentalz-thumbnail.webp';
import dentalzPreview from '../../assets/dentalz-preview.webp';
import dentalzPreviewPhone from '../../assets/dentalz-preview-phone.webp';

import dockerIcon from '../../assets/icons/docker-svgrepo-com.svg';
import expressIcon from '../../assets/icons/express-svgrepo-com.svg';
import githubIcon from '../../assets/icons/github-142-svgrepo-com.svg';
import htmlIcon from '../../assets/icons/html-5-svgrepo-com.svg';
import javascriptIcon from '../../assets/icons/javascript-svgrepo-com.svg';
import linuxIcon from '../../assets/icons/linux-svgrepo-com.svg';
import nodeIcon from '../../assets/icons/nodejs02-svgrepo-com(1).svg';
import postgresIcon from '../../assets/icons/postgresql-svgrepo-com.svg';
import reactIcon from '../../assets/icons/react-svgrepo-com.svg';
import tailwindIcon from '../../assets/icons/tailwind-css-svgrepo-com.svg';
import typescriptIcon from '../../assets/icons/typescript-svgrepo-com.svg';
import cssIcon from '../../assets/icons/css-3-svgrepo-com.svg';

export const SITE_META = {
    firstName: 'Muzi',
    lastName: 'Dube',
    fullName: 'Muzi Dube',
    monogram: 'M',
    roleFirstWord: 'FRONTEND',
    roleLastWord: 'DEVELOPER',
    availability: 'Available for freelance & corporate work',
    introKicker: 'Digital Craft & Engineering',
    introSummary:
        'Frontend developer crafting fast, accessible web experiences where considered design meets dependable business performance.',
    email: 'sakhumuzi511@gmail.com',
    phoneDisplay: '+268 7931 1799',
    phoneHref: 'tel:+26879311799',
    githubUrl: 'https://github.com/Muzi-Dube',
    linkedinUrl: 'https://www.linkedin.com/in/sakhumuzi-dube-566405356/',
    portrait: muziPortrait,
};

export const NAV_ITEMS = [
    { label: 'Home', href: '#hero-section' },
    { label: 'Projects', href: '#projects-section' },
    { label: 'About', href: '#about-me-section' },
    { label: 'Services', href: '#services-section' },
    { label: 'Contact', href: '#contact-section' },
];

export const PROJECTS = [
    {
        id: 'icyou',
        category: 'Web Application',
        name: 'iCYOU: Instagram Analyzer',
        description: 'A website that analyzes your data to find non followers on your profile.',
        link: 'https://icyou.netlify.app/',
        thumbnail: icyouThumbnail,
        previewImg: icyouPreview,
        previewImgPhone: icyouPreviewPhone,
    },
    {
        id: 'MADISON_ATTORNEYS',
        category: 'Corporate Legal',
        name: 'MADISON ATTORNEYS',
        description: 'A law firm landing page mock designed to showcase services and attract potential clients.',
        link: 'https://madisonattorneys.netlify.app/',
        thumbnail: madisonThumbnail,
        previewImg: madisonPreview,
        previewImgPhone: madisonPreviewPhone,
    },
    {
        id: 'gradex',
        category: 'Utility Tool',
        name: 'GradeX: Grade Calculator',
        description: 'Calculator for students to get fast feedback on their grades, i.e. GPA, Grade Average, APS score, etc.',
        link: 'https://gradexcalc.netlify.app/',
        thumbnail: gradexThumbnail,
        previewImg: gradexPreview,
        previewImgPhone: gradexPreviewPhone,
    },
    {
        id: 'dentalz',
        category: 'Healthcare Clinic',
        name: 'Dentalz: Dental Services Landing Page',
        description: 'Minimalist dental landing page for a "made up" dental service clinic.',
        link: 'https://dentalzclinic.netlify.app/',
        thumbnail: dentalzThumbnail,
        previewImg: dentalzPreview,
        previewImgPhone: dentalzPreviewPhone,
    },
];

export const ABOUT_PARAGRAPHS = [
    "I'm a frontend developer with a passion for building clean, scalable, and performant web applications tailored for modern businesses.",
    'I thrive on turning complex problems into intuitive interface designs that not only look distinguished, but function flawlessly across all devices.',
];

export const ABOUT_PILLARS = [
    {
        title: 'Brand Fidelity',
        description: 'Interfaces tailored for executive credibility.',
    },
    {
        title: 'Fast Execution',
        description: 'Lean architecture built for speed.',
    },
    {
        title: 'Accessible Flow',
        description: 'Clear contrast and semantic precision.',
    },
];

export const SERVICES = [
    {
        title: 'Development & Maintenance',
        items: [
            'Custom landing pages or full websites.',
            'Mobile-friendly, modern design.',
            'Built to respect your brand.',
            'Ready to launch.',
        ],
    },
    {
        title: 'Performance Optimization',
        items: [
            'Improved user experience.',
            'Faster loading times.',
            'Reduced lag and delays.',
            'Better performance on mobile.',
        ],
    },
    {
        title: 'Accessibility Improvement',
        items: [
            'Better readability and contrast.',
            'Improved navigation.',
            'More inclusive user experience.',
            'Cleaner, more usable design.',
        ],
    },
];

export const TECH_STACK = [
    { id: 'html5', name: 'HTML5', icon: htmlIcon },
    { id: 'css3', name: 'CSS3', icon: cssIcon },
    { id: 'javascript', name: 'JavaScript', icon: javascriptIcon },
    { id: 'react', name: 'React', icon: reactIcon },
    { id: 'typescript', name: 'TypeScript', icon: typescriptIcon },
    { id: 'tailwind', name: 'Tailwind CSS', icon: tailwindIcon },
    { id: 'node', name: 'Node.js', icon: nodeIcon },
    { id: 'express', name: 'Express.js', icon: expressIcon },
    { id: 'postgresql', name: 'PostgreSQL', icon: postgresIcon },
    { id: 'docker', name: 'Docker', icon: dockerIcon },
    { id: 'linux', name: 'Linux', icon: linuxIcon },
    { id: 'github', name: 'GitHub', icon: githubIcon },
];
