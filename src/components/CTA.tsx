'use client';

import { motion } from 'framer-motion';
import { Rocket, Check, ArrowRight, Sparkles, Star, Zap } from 'lucide-react';

const benefits = [
    { icon: Check, text: '14-day free trial' },
    { icon: Check, text: 'No credit card required' },
    { icon: Check, text: 'Cancel anytime' },
    { icon: Check, text: '24/7 support' },
];

const floatingIcons = [
    { Icon: Sparkles, delay: 0, duration: 3 },
    { Icon: Star, delay: 0.5, duration: 4 },
    { Icon: Zap, delay: 1, duration: 3.5 },
];

export default function CTA() {
    return (
        <section className="relative py-24 overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />

            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                        backgroundSize: '40px 40px'
                    }}
                />
            </div>

            {/* Floating Gradient Orbs */}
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
                className="absolute top-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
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
                className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl"
            />

            {/* Floating Icons */}
            {floatingIcons.map(({ Icon, delay, duration }, index) => (
                <motion.div
                    key={index}
                    className="absolute opacity-20"
                    style={{
                        left: `${20 + index * 30}%`,
                        top: `${20 + index * 20}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration,
                        delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <Icon className="w-12 h-12 text-white" />
                </motion.div>
            ))}

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8"
                    >
                        <Rocket className="w-4 h-4 text-purple-300 mr-2" />
                        <span className="text-sm text-purple-200 font-semibold">Limited Time Offer</span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
                    >
                        Ready to transform
                        <br />
                        <span className="relative inline-block mt-2">
              <span className="relative z-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                your business?
              </span>
              <motion.span
                  className="absolute bottom-2 left-0 right-0 h-4 bg-gradient-to-r from-purple-500/50 to-pink-500/50 blur-sm"
                  animate={{
                      scaleX: [0, 1],
                  }}
                  transition={{
                      duration: 0.8,
                      delay: 0.8,
                  }}
              />
            </span>
                    </motion.h2>

                    {/* Subheading */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="mt-6 text-lg sm:text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed"
                    >
                        Join thousands of satisfied customers who have transformed their business with our platform.
                        Start your journey today with our risk-free trial.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="group relative px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/20 overflow-hidden transition-all duration-300 w-full sm:w-auto"
                        >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100"
                                initial={{ x: '100%' }}
                                whileHover={{ x: '0%' }}
                                transition={{ duration: 0.3 }}
                            />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
                        >
              <span className="flex items-center justify-center gap-2">
                Contact Sales
                <Rocket className="w-5 h-5" />
              </span>
                        </motion.button>
                    </motion.div>

                    {/* Benefits Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto"
                    >
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <motion.div
                                    key={benefit.text}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.5 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex flex-col sm:flex-row items-center justify-center gap-2 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300"
                                >
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                                        <Icon className="w-4 h-4 text-white" strokeWidth={3} />
                                    </div>
                                    <span className="text-sm sm:text-base text-white font-medium text-center sm:text-left">
                    {benefit.text}
                  </span>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Trust Indicators */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="mt-12 pt-12 border-t border-white/10"
                    >
                        <p className="text-purple-300 text-sm mb-6">Trusted by industry leaders</p>
                        <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ opacity: 1, scale: 1.1 }}
                                    className="w-24 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm"
                                >
                                    <span className="text-white font-bold text-xs">LOGO {i}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Urgency Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{
                            duration: 0.5,
                            delay: 0.6,
                            type: "spring",
                            stiffness: 200
                        }}
                        viewport={{ once: true }}
                        className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Sparkles className="w-5 h-5 text-white" />
                        </motion.div>
                        <span className="text-white font-bold text-sm">
              🔥 Special offer: Get 2 months free on annual plans
            </span>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg className="w-full h-16 fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
                </svg>
            </div>
        </section>
    );
}