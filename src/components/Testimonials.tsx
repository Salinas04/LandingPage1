'use client';

import { motion } from 'framer-motion';
import { Star, Quote, TrendingUp, Users, Award } from 'lucide-react';

const testimonials = [
    {
        content: "This platform has completely transformed how we manage our projects. The intuitive interface and powerful features have boosted our team's productivity by 40%. Absolutely game-changing!",
        author: {
            name: 'Sarah Johnson',
            role: 'CEO, TechStart Inc.',
            avatar: 'SJ',
            image: null,
        },
        rating: 5,
        gradient: 'from-purple-500 to-pink-500',
        metric: '40% increase',
        metricLabel: 'Productivity',
    },
    {
        content: "The integration capabilities are phenomenal. We were able to connect all our existing tools seamlessly, and the customer support team was incredibly helpful throughout the entire onboarding process.",
        author: {
            name: 'Michael Chen',
            role: 'CTO, InnovateLab',
            avatar: 'MC',
            image: null,
        },
        rating: 5,
        gradient: 'from-blue-500 to-cyan-500',
        metric: '10+ integrations',
        metricLabel: 'Connected',
    },
    {
        content: "I've tried many similar solutions, but none come close to the reliability and feature set offered here. It's become an essential part of our daily workflow and we can't imagine working without it.",
        author: {
            name: 'Emily Rodriguez',
            role: 'Product Manager, GrowthCorp',
            avatar: 'ER',
            image: null,
        },
        rating: 5,
        gradient: 'from-emerald-500 to-teal-500',
        metric: '99.9% uptime',
        metricLabel: 'Reliability',
    },
    {
        content: "The ROI we've seen has been incredible. Within just 3 months, we've saved countless hours and significantly reduced operational costs. Best investment we've made this year.",
        author: {
            name: 'David Martinez',
            role: 'Operations Director, ScaleUp',
            avatar: 'DM',
            image: null,
        },
        rating: 5,
        gradient: 'from-orange-500 to-red-500',
        metric: '3 months ROI',
        metricLabel: 'Payback',
    },
    {
        content: "Customer support is outstanding. Every question is answered promptly and thoroughly. The team genuinely cares about our success and it shows in every interaction.",
        author: {
            name: 'Lisa Thompson',
            role: 'Head of Customer Success, DataFlow',
            avatar: 'LT',
            image: null,
        },
        rating: 5,
        gradient: 'from-pink-500 to-rose-500',
        metric: '<2 hour',
        metricLabel: 'Response Time',
    },
    {
        content: "The analytics and reporting features give us insights we never had before. Making data-driven decisions has never been easier. This tool has truly elevated our business strategy.",
        author: {
            name: 'James Wilson',
            role: 'Analytics Lead, InsightCo',
            avatar: 'JW',
            image: null,
        },
        rating: 5,
        gradient: 'from-indigo-500 to-purple-500',
        metric: '5x faster',
        metricLabel: 'Reporting',
    },
];

const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Customers' },
    { icon: Star, value: '4.9/5', label: 'Average Rating' },
    { icon: Award, value: '50+', label: 'Industry Awards' },
    { icon: TrendingUp, value: '98%', label: 'Customer Retention' },
];

export default function Testimonials() {
    return (
        <section className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />

                {/* Floating Quotes */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-10 opacity-5"
                >
                    <Quote className="w-32 h-32 text-purple-500" />
                </motion.div>
                <motion.div
                    animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-20 right-10 opacity-5"
                >
                    <Quote className="w-32 h-32 text-pink-500" />
                </motion.div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full mb-6"
                    >
                        <Star className="w-4 h-4 text-purple-600 mr-2 fill-purple-600" />
                        <span className="text-sm text-purple-700 font-semibold">Customer Stories</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6"
                    >
                        Loved by{' '}
                        <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              thousands
            </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-lg sm:text-xl text-slate-600"
                    >
                        See what our customers have to say about their experience with our platform
                    </motion.p>
                </div>

                {/* Stats Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <motion.div
                                key={stat.label}
                                whileHover={{ y: -5 }}
                                className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 text-center"
                            >
                                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 mb-3">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-600">{stat.label}</div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.author.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, scale: 1.02 }}
                            className="group relative"
                        >
                            {/* Card */}
                            <div className="relative h-full bg-white rounded-2xl p-8 shadow-lg border border-slate-200/50 hover:shadow-xl hover:border-slate-300 transition-all duration-300 overflow-hidden">
                                {/* Top Gradient Bar */}
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${testimonial.gradient}`} />

                                {/* Quote Icon */}
                                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                                    <Quote className="w-16 h-16 text-slate-900" />
                                </div>

                                {/* Stars */}
                                <div className="flex items-center gap-1 mb-4 relative z-10">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.5 + i * 0.1 }}
                                            viewport={{ once: true }}
                                        >
                                            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Content */}
                                <blockquote className="relative z-10 mb-6">
                                    <p className="text-slate-700 leading-relaxed">
                                        "{testimonial.content}"
                                    </p>
                                </blockquote>

                                {/* Metric Badge */}
                                <div className="mb-6">
                                    <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${testimonial.gradient} rounded-full`}>
                                        <TrendingUp className="w-4 h-4 text-white" />
                                        <span className="text-white font-bold text-sm">{testimonial.metric}</span>
                                        <span className="text-white/80 text-xs">{testimonial.metricLabel}</span>
                                    </div>
                                </div>

                                {/* Author */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center shadow-lg`}>
                    <span className="text-lg font-bold text-white">
                      {testimonial.author.avatar}
                    </span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-900">
                                            {testimonial.author.name}
                                        </div>
                                        <div className="text-sm text-slate-600">
                                            {testimonial.author.role}
                                        </div>
                                    </div>
                                </div>

                                {/* Hover Gradient Background */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl shadow-xl">
                        <div className="text-left">
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Join thousands of happy customers
                            </h3>
                            <p className="text-slate-300">
                                Start your free trial today. No credit card required.
                            </p>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap flex items-center gap-2"
                        >
                            Get Started Free
                            <Star className="w-5 h-5 fill-white" />
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}