'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown, ArrowRight } from 'lucide-react';

const plans = [
    {
        name: 'Starter',
        price: { monthly: 0, annual: 0 },
        description: 'Perfect for getting started',
        features: [
            'Up to 3 projects',
            'Basic analytics',
            'Email support',
            '1GB storage',
            'Standard templates',
            'Community access',
        ],
        cta: 'Get Started',
        popular: false,
        icon: Sparkles,
        gradient: 'from-slate-500 to-slate-600',
        badge: 'FREE',
    },
    {
        name: 'Professional',
        price: { monthly: 29, annual: 290 },
        description: 'Best for growing businesses',
        features: [
            'Unlimited projects',
            'Advanced analytics',
            'Priority support',
            '100GB storage',
            'Premium templates',
            'Custom integrations',
            'Team collaboration',
            'Advanced reporting',
            'API access',
        ],
        cta: 'Start Pro Trial',
        popular: true,
        icon: Zap,
        gradient: 'from-purple-500 to-pink-500',
        badge: 'POPULAR',
    },
    {
        name: 'Enterprise',
        price: { monthly: 99, annual: 990 },
        description: 'For large organizations',
        features: [
            'Everything in Professional',
            'Custom branding',
            'Dedicated support',
            'Unlimited storage',
            'Advanced security',
            'SSO integration',
            'White-label solution',
            'Custom workflows',
            'SLA guarantee',
            '24/7 phone support',
        ],
        cta: 'Contact Sales',
        popular: false,
        icon: Crown,
        gradient: 'from-amber-500 to-orange-500',
        badge: 'ENTERPRISE',
    },
];

export default function Pricing() {
    const [billingPeriod, setBillingPeriod] = useState('monthly');

    return (
        <section className="relative py-24 bg-gradient-to-b from-white via-purple-50/30 to-white overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-pink-300/20 rounded-full blur-3xl" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
                            backgroundSize: '50px 50px'
                        }}
                    />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-500/20 rounded-full mb-6"
                    >
                        <Sparkles className="w-4 h-4 text-purple-600 mr-2" />
                        <span className="text-sm text-purple-700 font-semibold">Simple Pricing</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6"
                    >
                        Pricing that{' '}
                        <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              scales with you
            </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-lg sm:text-xl text-slate-600"
                    >
                        Choose the perfect plan for your business needs. All plans include a 14-day free trial.
                    </motion.p>
                </div>

                {/* Billing Toggle */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center mb-12"
                >
                    <div className="relative inline-flex items-center p-1 bg-slate-200/80 backdrop-blur-sm rounded-xl shadow-inner">
                        <button
                            onClick={() => setBillingPeriod('monthly')}
                            className={`relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                billingPeriod === 'monthly'
                                    ? 'text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {billingPeriod === 'monthly' && (
                                <motion.div
                                    layoutId="billing-bg"
                                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">Monthly</span>
                        </button>

                        <button
                            onClick={() => setBillingPeriod('annual')}
                            className={`relative px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                                billingPeriod === 'annual'
                                    ? 'text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                            }`}
                        >
                            {billingPeriod === 'annual' && (
                                <motion.div
                                    layoutId="billing-bg"
                                    className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg shadow-lg"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">Annual</span>
                            <span className="ml-2 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">
                Save 17%
              </span>
                        </button>
                    </div>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 max-w-7xl mx-auto">
                    {plans.map((plan, index) => {
                        const Icon = plan.icon;
                        const price = billingPeriod === 'monthly' ? plan.price.monthly : plan.price.annual;
                        const savings = plan.price.monthly * 12 - plan.price.annual;

                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`relative group ${plan.popular ? 'md:-mt-4 md:scale-105' : ''}`}
                            >
                                {/* Popular Badge */}
                                {plan.popular && (
                                    <div className="absolute -top-5 left-0 right-0 flex justify-center z-20">
                                        <motion.div
                                            initial={{ scale: 0, rotate: -12 }}
                                            whileInView={{ scale: 1, rotate: 0 }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 260,
                                                damping: 20,
                                                delay: 0.4
                                            }}
                                            viewport={{ once: true }}
                                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
                                        >
                                            <Sparkles className="w-3 h-3" />
                                            {plan.badge}
                                        </motion.div>
                                    </div>
                                )}

                                {/* Card */}
                                <div className={`relative h-full bg-white rounded-3xl shadow-xl overflow-hidden transition-all duration-300 ${
                                    plan.popular
                                        ? 'border-2 border-purple-500 shadow-purple-200/50 hover:shadow-2xl hover:shadow-purple-300/50'
                                        : 'border border-slate-200 hover:border-slate-300 hover:shadow-2xl'
                                }`}>
                                    {/* Gradient Background */}
                                    <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${plan.gradient}`} />

                                    <div className="p-8">
                                        {/* Icon */}
                                        <div className="mb-6">
                                            <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${plan.gradient} shadow-lg`}>
                                                <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                                            </div>
                                        </div>

                                        {/* Plan Name & Description */}
                                        <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                                        <p className="text-slate-600 mb-6">{plan.description}</p>

                                        {/* Price */}
                                        <div className="mb-6">
                                            <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-extrabold text-slate-900">
                          ${price}
                        </span>
                                                <span className="text-slate-500 font-medium">
                          /{billingPeriod === 'monthly' ? 'month' : 'year'}
                        </span>
                                            </div>
                                            {billingPeriod === 'annual' && savings > 0 && (
                                                <p className="text-sm text-green-600 font-semibold mt-2">
                                                    Save ${savings}/year
                                                </p>
                                            )}
                                        </div>

                                        {/* CTA Button */}
                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                                                plan.popular
                                                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/60'
                                                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                                            }`}
                                        >
                                            {plan.cta}
                                            <ArrowRight className="w-4 h-4" />
                                        </motion.button>
                                    </div>

                                    {/* Features List */}
                                    <div className="px-8 pb-8">
                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                                            What's included
                                        </h4>
                                        <ul className="space-y-3">
                                            {plan.features.map((feature, idx) => (
                                                <motion.li
                                                    key={feature}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.5 + idx * 0.05 }}
                                                    viewport={{ once: true }}
                                                    className="flex items-start gap-3"
                                                >
                                                    <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-br ${plan.gradient} flex items-center justify-center mt-0.5`}>
                                                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                                    </div>
                                                    <span className="text-slate-600 text-sm">{feature}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="inline-flex flex-col items-center gap-4 p-8 bg-slate-100 rounded-2xl">
                        <div className="flex items-center gap-3 text-slate-700">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className="font-semibold">14-day free trial</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className="font-semibold">No credit card required</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-700">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className="font-semibold">Cancel anytime</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}