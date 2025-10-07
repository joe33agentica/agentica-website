import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Brain, Settings, Users, TrendingUp, Award, ChevronRight, Play } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';
import AnimatedBackground from './components/AnimatedBackground';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import UnsubscribePage from './pages/UnsubscribePage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import AdminRoute from './components/AdminRoute';
import NotFoundPage from './pages/NotFoundPage';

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

const scaleOnHover = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.98 }
};

const LandingPage = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: Zap,
      title: 'Workflow Automation',
      description: 'Streamline repetitive tasks and eliminate manual processes with intelligent automation solutions.',
      features: ['Process mapping', 'Task automation', 'Workflow optimization', 'Performance monitoring']
    },
    {
      icon: Brain,
      title: 'AI Solutions',
      description: 'Leverage artificial intelligence to make smarter decisions and enhance your business operations.',
      features: ['Predictive analytics', 'Smart recommendations', 'Data insights', 'Machine learning models']
    },
    {
      icon: Settings,
      title: 'CRM & SaaS Integrations',
      description: 'Connect your tools and systems for seamless data flow and unified business operations.',
      features: ['API integrations', 'Data synchronization', 'Custom connectors', 'Real-time updates']
    }
  ];


  return (
    <div className="min-h-screen">
      <AnimatedBackground />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <motion.div 
            className="text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 leading-tight"
              variants={fadeInUp}
            >
              Your Trusted AI
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Transformational Partner</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-slate-600 mb-12 max-w-4xl mx-auto leading-relaxed"
              variants={fadeInUp}
            >
              Transform your business with intelligent automation solutions that eliminate repetitive tasks, 
              boost productivity, and drive growth. Let AI work for you while you focus on what matters most.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              variants={fadeInUp}
            >
              <motion.a
                href="https://agenticasolutions.setmore.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Book a Free Automation Audit</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
              variants={fadeInUp}
            >
              Our
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Services</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-slate-600 max-w-3xl mx-auto"
              variants={fadeInUp}
            >
              We specialize in creating custom automation solutions that transform how your business operates.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  className="group bg-gradient-to-br from-white to-slate-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:border-blue-200"
                  variants={fadeInUp}
                  whileHover={{ y: -8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="mb-6">
                    <motion.div 
                      className="inline-flex p-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-xl group-hover:from-blue-200 group-hover:to-indigo-200 transition-all duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Icon className="w-8 h-8 text-blue-600 transition-transform duration-300" />
                      </motion.div>
                    </motion.div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3">
                        <ChevronRight className="w-4 h-4 text-blue-500" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>


      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.h2 
                className="text-4xl md:text-5xl font-bold text-slate-900 mb-8"
                variants={fadeInUp}
              >
                About
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Agentica Solutions</span>
              </motion.h2>
              <motion.div 
                className="space-y-6 text-lg text-slate-600 leading-relaxed"
                variants={staggerContainer}
              >
                <motion.p variants={fadeInUp}>
                  Founded with a vision to democratize business automation, Agentica Solutions helps companies 
                  of all sizes harness the power of AI and intelligent workflows to drive growth and efficiency.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Our team of automation experts combines deep technical knowledge with business acumen to 
                  deliver solutions that not only work but transform how you operate. We believe that every 
                  business deserves access to cutting-edge automation technology.
                </motion.p>
              </motion.div>
            </motion.div>

            <motion.div 
              className="relative"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.div 
                className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl p-8"
                variants={fadeInUp}
              >
                <motion.div 
                  className="grid grid-cols-2 gap-6"
                  variants={staggerContainer}
                >
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg text-center"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-slate-900">Expert Team</div>
                    <div className="text-slate-600">Certified professionals</div>
                  </motion.div>
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg text-center"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-slate-900">Proven ROI</div>
                    <div className="text-slate-600">Measurable results</div>
                  </motion.div>
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg text-center"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Zap className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-slate-900">Fast Delivery</div>
                    <div className="text-slate-600">Quick implementation</div>
                  </motion.div>
                  <motion.div 
                    className="bg-white p-6 rounded-xl shadow-lg text-center"
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Award className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-slate-900">Award Winning</div>
                    <div className="text-slate-600">Industry recognition</div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

const App = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/unsubscribe" element={<UnsubscribePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        } />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <ChatbotWidget />
    </div>
  );
};

export default App;