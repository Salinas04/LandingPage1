'use client';

import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Zap } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 min-h-screen">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                />

                {/* Floating particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/40 rounded-full"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 1, 0.2],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen py-20">
                    {/* Content Section */}
                    <div className="lg:w-1/2 lg:pr-12">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center px-4 py-2 bg-purple-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full mb-6"
                        >
                            <Sparkles className="w-4 h-4 text-purple-300 mr-2" />
                            <span className="text-sm text-purple-200 font-medium">Trusted by 10,000+ companies</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6"
                        >
                            Transform your{' '}
                            <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  business
                </span>
                <motion.span
                    className="absolute bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-purple-500/50 to-pink-500/50 blur-sm"
                    animate={{
                        scaleX: [0, 1],
                    }}
                    transition={{
                        duration: 0.8,
                        delay: 0.8,
                    }}
                />
              </span>{' '}
                            today
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg sm:text-xl text-slate-300 mb-8 max-w-xl leading-relaxed"
                        >
                            Streamline your workflow with our cutting-edge SaaS solution.
                            Boost productivity, reduce costs, and scale effortlessly.
                        </motion.p>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="grid grid-cols-3 gap-6 mb-10"
                        >
                            {[
                                { value: '99.9%', label: 'Uptime' },
                                { value: '50K+', label: 'Users' },
                                { value: '4.9/5', label: 'Rating' },
                            ].map((stat, idx) => (
                                <div key={idx} className="text-center lg:text-left">
                                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-slate-400">{stat.label}</div>
                                </div>
                            ))}
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-white shadow-lg shadow-purple-500/50 overflow-hidden"
                            >
                <span className="relative z-10 flex items-center justify-center">
                  Get Started
                  <Zap className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500"
                                    initial={{ x: '100%' }}
                                    whileHover={{ x: '0%' }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-white hover:bg-white/20 transition-all"
                            >
                <span className="flex items-center justify-center">
                  Live Demo
                  <TrendingUp className="w-5 h-5 ml-2" />
                </span>
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Visual Section */}
                    <div className="lg:w-1/2 mt-16 lg:mt-0">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="relative"
                        >
                            {/* Main card */}
                            <div className="relative bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                                <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 flex items-center justify-center relative overflow-hidden">
                                    {/* Animated grid */}
                                    <div className="absolute inset-0 opacity-20">
                                        <div className="absolute inset-0" style={{
                                            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                                            backgroundSize: '50px 50px'
                                        }} />
                                    </div>

                                    {/* Center icon */}
                                    <motion.div
                                        animate={{
                                            rotate: [0, 360],
                                        }}
                                        transition={{
                                            duration: 20,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                        className="relative z-10"
                                    >
                                        <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center border border-white/30">
                                            <Zap className="w-16 h-16 text-white" strokeWidth={2} />
                                        </div>
                                    </motion.div>

                                    {/* Floating elements */}
                                    {[...Array(6)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                                            style={{
                                                left: `${20 + Math.cos(i * Math.PI / 3) * 35}%`,
                                                top: `${50 + Math.sin(i * Math.PI / 3) * 35}%`,
                                            }}
                                            animate={{
                                                y: [0, -20, 0],
                                                rotate: [0, 180, 360],
                                            }}
                                            transition={{
                                                duration: 3 + i * 0.5,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                            }}
                                        />
                                    ))}
                                </div>

                                {/* Stats overlay */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1 }}
                                    className="mt-6 grid grid-cols-2 gap-4"
                                >
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                        <div className="text-2xl font-bold text-white mb-1">↑ 234%</div>
                                        <div className="text-sm text-slate-300">Growth</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                        <div className="text-2xl font-bold text-white mb-1">$2.4M</div>
                                        <div className="text-sm text-slate-300">Revenue</div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Decorative elements */}
                            <motion.div
                                animate={{
                                    rotate: [0, 360],
                                }}
                                transition={{
                                    duration: 30,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                className="absolute -top-8 -right-8 w-32 h-32 border-4 border-purple-500/30 rounded-full"
                            />
                            <motion.div
                                animate={{
                                    rotate: [360, 0],
                                }}
                                transition={{
                                    duration: 25,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                className="absolute -bottom-8 -left-8 w-24 h-24 border-4 border-pink-500/30 rounded-full"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}