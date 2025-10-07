import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const PricingPage = () => {
  const navigate = useNavigate();

  const pricingTiers = [
    {
      name: 'Starter',
      price: '$2,500',
      period: 'one-time',
      description: 'Perfect for small businesses looking to automate basic workflows',
      features: [
        'Up to 3 automated workflows',
        'Basic CRM integration',
        'Email automation',
        '30 days support',
        'Setup & training included',
        'Monthly performance report'
      ],
      popular: false,
      cta: 'Get Started',
      color: 'blue'
    },
    {
      name: 'Growth',
      price: '$5,500',
      period: 'one-time',
      description: 'Ideal for growing companies ready to scale their operations',
      features: [
        'Up to 10 automated workflows',
        'Advanced CRM & SaaS integrations',
        'AI-powered lead scoring',
        'Custom dashboard & analytics',
        '90 days support',
        'Priority setup & training',
        'Bi-weekly optimization calls',
        'ROI tracking & reporting'
      ],
      popular: true,
      cta: 'Most Popular',
      color: 'indigo'
    },
    {
      name: 'Enterprise',
      price: '$12,000',
      period: 'one-time',
      description: 'Comprehensive solution for large organizations with complex needs',
      features: [
        'Unlimited automated workflows',
        'Full-stack integrations',
        'Custom AI solutions',
        'Dedicated success manager',
        '1 year support & maintenance',
        'White-glove implementation',
        'Weekly strategy sessions',
        'Custom reporting & analytics',
        'Priority feature requests',
        'Multi-team training'
      ],
      popular: false,
      cta: 'Contact Sales',
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <AnimatedBackground />
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div 
          className="text-center mb-16"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
            variants={fadeInUp}
          >
            Choose Your
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Automation </span>
            Plan
          </motion.h1>
          <motion.p 
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            Transform your business with our proven automation solutions. Each plan includes everything you need to streamline operations and boost productivity.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              className={`relative bg-white rounded-2xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                tier.popular 
                  ? 'border-indigo-500 ring-4 ring-indigo-100' 
                  : 'border-slate-200 hover:border-blue-300'
              }`}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {tier.popular && (
                <motion.div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </motion.div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-slate-900">{tier.price}</span>
                    <span className="text-slate-600 ml-2">{tier.period}</span>
                  </div>
                  <p className="text-slate-600">{tier.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    tier.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
                      : 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:shadow-xl'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom Plan CTA */}
        <motion.div 
          className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="relative z-10">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Need a Custom Solution?
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Every business is unique. Let's discuss your specific automation needs and create a tailored plan that delivers maximum ROI.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <motion.a
                href="https://agenticasolutions.setmore.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Schedule Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.button
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  navigate('/contact');
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                }}
              >
                Request Custom Quote
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div 
          className="mt-20"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2 
            className="text-3xl font-bold text-center text-slate-900 mb-12"
            variants={fadeInUp}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            variants={staggerContainer}
          >
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                What's included in the setup?
              </h3>
              <p className="text-slate-600">
                Complete workflow analysis, custom automation development, integration setup, team training, and ongoing support during the included period.
              </p>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                How long does implementation take?
              </h3>
              <p className="text-slate-600">
                Starter: 2-3 weeks, Growth: 4-6 weeks, Enterprise: 8-12 weeks. Timeline depends on complexity and integration requirements.
              </p>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Do you offer ongoing maintenance?
              </h3>
              <p className="text-slate-600">
                Yes! All plans include support periods, and we offer extended maintenance packages to keep your automations running smoothly.
              </p>
            </motion.div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-lg"
              variants={fadeInUp}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-3">
                Can I upgrade my plan later?
              </h3>
              <p className="text-slate-600">
                Absolutely! You can upgrade at any time, and we'll credit your previous investment toward the higher tier.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PricingPage;