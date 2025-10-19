'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Puzzle, Headphones, Sparkles, TrendingUp } from 'lucide-react';

const features = [
    {
        name: 'Lightning Fast',
        description: 'Built with performance in mind. Experience blazing fast load times and smooth interactions that keep your users engaged.',
        icon: Zap,
        gradient: 'from-yellow-500 to-orange-500',
        bgGradient: 'from-yellow-50 to-orange-50',
    },
    {
        name: 'Secure & Reliable',
        description: 'Enterprise-grade security with 99.9% uptime guarantee. Your data is always safe, encrypted, and accessible when you need it.',
        icon: Shield,
        gradient: 'from-green-500 to-emerald-500',
        bgGradient: 'from-green-50 to-emerald-50',
    },
    {
        name: 'Easy Integration',
        description: 'Seamlessly integrate with your existing tools and workflows. Get up and running in minutes with our simple API.',
        icon: Puzzle,
        gradient: 'from-blue-500 to-cyan-500',
        bgGradient: 'from-blue-50 to-cyan-50',
    },
    {
        name: '24/7 Support',
        description: 'Get help when you need it. Our expert support team is available around the clock to assist you with any questions.',
        icon: Headphones,
        gradient: 'from-purple-500 to-pink-500',
        bgGradient: 'from-purple-50 to-pink-50',
    },
    {
        name: 'AI-Powered',
        description: 'Leverage cutting-edge artificial intelligence to automate tasks, gain insights, and make smarter decisions faster.',
        icon: Sparkles,
        gradient: 'from-indigo-500 to-purple-500',
        bgGradient: 'from-indigo-50 to-purple-50',
    },
    {
        name: 'Scale Infinitely',
        description: 'Built to grow with your business. Our infrastructure scales automatically to handle millions of users effortlessly.',
        icon: TrendingUp,
        gradient: 'from-rose-500 to-pink-500',
        bgGradient: 'from-rose-50 to-pink-50',
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

export default function Features() {
    return (
        <section className="relative py-24 bg-gradient-to-b from-white via-slate-50 to-white overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-purple-600 mr-2" />
                        <span className="text-sm text-purple-700 font-semibold">Powerful Features</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6"
                    >
                        Everything you need to{' '}
                        <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              succeed
            </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-lg sm:text-xl text-slate-600 leading-relaxed"
                    >
                        Powerful features designed to streamline your workflow, boost productivity,
                        and help you achieve your goals faster than ever before.
                    </motion.p>
                </div>

                {/* Features Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={feature.name}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="group relative"
                            >
                                {/* Card */}
                                <div className="relative h-full bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 border border-slate-200/50 hover:shadow-xl hover:shadow-slate-300/50 transition-all duration-300 overflow-hidden">
                                    {/* Gradient Background on Hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                    {/* Content */}
                                    <div className="relative z-10">
                                        {/* Icon Container */}
                                        <div className="mb-6 relative">
                                            <motion.div
                                                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                                                transition={{ duration: 0.5 }}
                                                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                                            >
                                                <Icon className="w-8 h-8 text-white" strokeWidth={2} />
                                            </motion.div>

                                            {/* Glow Effect */}
                                            <div className={`absolute inset-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                                        </div>

                                        {/* Text Content */}
                                        <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                                            {feature.name}
                                        </h3>

                                        <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">
                                            {feature.description}
                                        </p>

                                        {/* Hover Arrow */}
                                        <motion.div
                                            initial={{ opacity: 0, x: -10 }}
                                            whileHover={{ opacity: 1, x: 0 }}
                                            className="mt-4 flex items-center text-sm font-semibold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text"
                                        >
                                            Learn more
                                            <svg className="w-4 h-4 ml-1 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </motion.div>
                                    </div>

                                    {/* Decorative Corner */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-slate-100/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Floating Badge for Featured Items */}
                                {index === 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.5 }}
                                        viewport={{ once: true }}
                                        className="absolute -top-3 -right-3 z-20"
                                    >
                                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                                            Popular
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Bottom CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl shadow-xl shadow-purple-500/30">
                        <div className="text-left">
                            <h3 className="text-2xl font-bold text-white mb-2">Ready to get started?</h3>
                            <p className="text-purple-100">Join thousands of satisfied customers today.</p>
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap"
                        >
                            Start Free Trial →
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}