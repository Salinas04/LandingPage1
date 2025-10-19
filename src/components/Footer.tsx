'use client';

import { motion } from 'framer-motion';
import { Zap, Mail, MapPin, Phone, Send, Heart, Twitter, Github, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';

const footerNavigation = {
    product: [
        { name: 'Features', href: '#features' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'API', href: '#' },
        { name: 'Integrations', href: '#' },
        { name: 'Changelog', href: '#' },
    ],
    company: [
        { name: 'About Us', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Careers', href: '#' },
        { name: 'Contact', href: '#' },
        { name: 'Press Kit', href: '#' },
    ],
    resources: [
        { name: 'Documentation', href: '#' },
        { name: 'Help Center', href: '#' },
        { name: 'Tutorials', href: '#' },
        { name: 'Community', href: '#' },
        { name: 'Status', href: '#' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '#' },
        { name: 'Terms of Service', href: '#' },
        { name: 'Cookie Policy', href: '#' },
        { name: 'GDPR', href: '#' },
        { name: 'Licenses', href: '#' },
    ],
};

const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'GitHub', icon: Github, href: '#', color: 'hover:text-slate-900' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-600' },
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { name: 'YouTube', icon: Youtube, href: '#', color: 'hover:text-red-600' },
];

export default function Footer() {
    return (
        <footer className="relative bg-slate-900" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>

            {/* Background Pattern */}
            <div className="absolute inset-0 overflow-hidden opacity-5">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            {/* Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-48 -left-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                    {/* Brand Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="lg:col-span-4 space-y-8"
                    >
                        {/* Logo */}
                        <div className="flex items-center group cursor-pointer">
                            <div className="relative">
                                <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300">
                                    <Zap className="h-6 w-6 text-white" strokeWidth={2.5} />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                            </div>
                            <span className="ml-3 text-2xl font-bold text-white">SaaS Template</span>
                        </div>

                        {/* Description */}
                        <p className="text-slate-400 text-base leading-relaxed max-w-md">
                            The modern SaaS landing page template built with Next.js, Tailwind CSS, and Framer Motion.
                            Perfect for your next project.
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group">
                                <Mail className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" />
                                <a href="mailto:hello@saastemplate.com" className="text-sm">hello@saastemplate.com</a>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group">
                                <Phone className="w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" />
                                <a href="tel:+1234567890" className="text-sm">+1 (234) 567-890</a>
                            </div>
                            <div className="flex items-center gap-3 text-slate-400">
                                <MapPin className="w-5 h-5 text-purple-400" />
                                <span className="text-sm">San Francisco, CA 94102</span>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h4 className="text-white font-semibold mb-3">Subscribe to our newsletter</h4>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                                >
                                    <Send className="w-5 h-5" />
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Navigation Links */}
                    <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {/* Product */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Product</h3>
                            <ul className="space-y-3">
                                {footerNavigation.product.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="text-slate-400 hover:text-white transition-colors text-sm flex items-center group"
                                        >
                                            <span className="w-0 h-0.5 bg-purple-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Company */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Company</h3>
                            <ul className="space-y-3">
                                {footerNavigation.company.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="text-slate-400 hover:text-white transition-colors text-sm flex items-center group"
                                        >
                                            <span className="w-0 h-0.5 bg-purple-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Resources */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Resources</h3>
                            <ul className="space-y-3">
                                {footerNavigation.resources.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="text-slate-400 hover:text-white transition-colors text-sm flex items-center group"
                                        >
                                            <span className="w-0 h-0.5 bg-purple-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Legal */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            viewport={{ once: true }}
                        >
                            <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-4">Legal</h3>
                            <ul className="space-y-3">
                                {footerNavigation.legal.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className="text-slate-400 hover:text-white transition-colors text-sm flex items-center group"
                                        >
                                            <span className="w-0 h-0.5 bg-purple-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2" />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-12 pt-8 border-t border-slate-800"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        {/* Copyright */}
                        <p className="text-slate-400 text-sm text-center md:text-left">
                            © 2024 SaaS Template. All rights reserved. Made with{' '}
                            <Heart className="inline w-4 h-4 text-red-500 fill-red-500 mx-1" />
                            using Next.js & Tailwind CSS
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        whileHover={{ scale: 1.2, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`text-slate-400 ${social.color} transition-colors`}
                                        aria-label={social.name}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Additional Info */}
                    <div className="mt-6 pt-6 border-t border-slate-800/50 flex flex-wrap justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              All systems operational
            </span>
                        <a href="#" className="hover:text-slate-300 transition-colors">Status Page</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">API Status</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Security</a>
                        <span>v2.1.0</span>
                    </div>
                </motion.div>
            </div>

            {/* Back to Top Button (Optional) */}
            <motion.button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg text-white hover:shadow-purple-500/50 transition-all duration-300 lg:hidden"
                aria-label="Scroll to top"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
            </motion.button>
        </footer>
    );
}