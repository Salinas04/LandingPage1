'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { ArrowUp } from 'lucide-react';

export default function Home() {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 400);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    // Intersection Observer for section animations
    useEffect(() => {
        const sections = document.querySelectorAll('.fade-in-section');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 transform origin-left z-50"
                style={{ scaleX }}
            />

            <main className="relative min-h-screen overflow-hidden bg-slate-50">
                {/* Background Pattern */}
                <div className="fixed inset-0 -z-10 opacity-30">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `radial-gradient(circle at 2px 2px, rgb(148 163 184 / 0.15) 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }}
                    />
                </div>

                {/* Floating Gradient Orbs */}
                <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
                    <motion.div
                        animate={{
                            x: [0, 100, 0],
                            y: [0, -100, 0],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            x: [0, -100, 0],
                            y: [0, 100, 0],
                        }}
                        transition={{
                            duration: 25,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl"
                    />
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                            y: [0, -50, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-1/2 right-1/3 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl"
                    />
                </div>

                {/* Hero Section */}
                <section id="hero">
                    <Hero />
                </section>

                {/* Features Section */}
                <section id="features" className="fade-in-section relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent pointer-events-none" />
                    <Features />
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="fade-in-section relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
                    <Pricing />
                </section>

                {/* Testimonials Section */}
                <section id="testimonials" className="fade-in-section relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white pointer-events-none" />
                    <Testimonials />
                </section>

                {/* CTA Section */}
                <section id="cta" className="fade-in-section relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-900 pointer-events-none" />
                    <CTA />
                </section>

                {/* Footer Section */}
                <section id="footer">
                    <Footer />
                </section>

                {/* Scroll to Top Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: showScrollTop ? 1 : 0,
                        scale: showScrollTop ? 1 : 0
                    }}
                    transition={{
                        duration: 0.3,
                        type: "spring",
                        stiffness: 260,
                        damping: 20
                    }}
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 z-40 p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 hover:scale-110 transition-all duration-300 group"
                    aria-label="Scroll to top"
                >
                    <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
                </motion.button>

                {/* Floating Action Elements */}
                <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="fixed right-0 top-1/2 -translate-y-1/2 z-30 hidden lg:block"
                >
                    <div className="flex flex-col gap-4 bg-white/80 backdrop-blur-sm rounded-l-2xl shadow-lg p-3 border border-slate-200">
                        {[
                            { icon: '🚀', label: 'Demo', href: '#hero' },
                            { icon: '⚡', label: 'Features', href: '#features' },
                            { icon: '💎', label: 'Pricing', href: '#pricing' },
                            { icon: '💬', label: 'Reviews', href: '#testimonials' },
                        ].map((item, idx) => (
                            <motion.a
                                key={idx}
                                href={item.href}
                                whileHover={{ scale: 1.1, x: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-300"
                                title={item.label}
                            >
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
                                <span className="absolute right-full mr-3 px-3 py-1 bg-slate-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
                  {item.label}
                </span>
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* Announcement Bar (optional) */}
                <motion.div
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                    className="fixed top-4 left-1/2 -translate-x-1/2 z-40 hidden md:block"
                >
                    <div className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg shadow-purple-500/50 backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
            </span>
                        <span className="text-sm font-medium">
              🎉 New: AI-powered features now available!
            </span>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-1 bg-white/20 hover:bg-white/30 rounded-full text-xs font-semibold transition-colors duration-200"
                        >
                            Learn More →
                        </motion.button>
                    </div>
                </motion.div>
            </main>

            <style jsx>{`
        .fade-in-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .fade-in-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
        </>
    );
}
