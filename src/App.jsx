import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
    useScrollReveal();

    return (
        <>
            <Header />
            <main className="main">
                <Hero />
                <Projects />
                <About />
                <Services />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
