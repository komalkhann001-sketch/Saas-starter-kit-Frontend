import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Shield, BarChart } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary-600">SaaS Kit</div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-primary-600 transition-colors">Pricing</a>
            <Link to="/login" className="btn-secondary">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-extrabold mb-6 tracking-tight"
          >
            Launch Your SaaS <br />
            <span className="text-primary-600">In Record Time</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
          >
            The ultimate Multi-Tenant SaaS Boilerplate with Authentication, Multi-Tenancy, 
            Stripe Subscriptions, and a Premium UI Kit.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <Link to="/register?plan=pro" className="btn-primary px-10 py-4 text-lg flex items-center shadow-2xl shadow-primary-500/40 hover:scale-105 transition-all active:scale-95">
              Start Building Now <ArrowRight className="ml-2" size={24} />
            </Link>
            <Link to="/login" className="btn-secondary px-10 py-4 text-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-all">
              View Demo
            </Link>
          </motion.div>
        </div>
      </section>


      {/* Features */}
      <section id="features" className="py-20 bg-white dark:bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need</h2>
            <p className="text-slate-500">Stop wasting weeks on boilerplate code. Focus on your product.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="text-primary-600" />} 
              title="Fast Development" 
              desc="Pre-built components and backend logic to get you up and running in minutes."
            />
            <FeatureCard 
              icon={<Shield className="text-green-600" />} 
              title="Secure Auth" 
              desc="JWT based authentication with refresh tokens and Google OAuth 2.0 integration."
            />
            <FeatureCard 
              icon={<BarChart className="text-purple-600" />} 
              title="Multi-Tenant" 
              desc="Complete isolation of tenant data and organization-wide role management."
            />
          </div>
        </div>
      </section>

      {/* Pricing placeholder - usually shared with PricingCard */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-16">Simple, transparent pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
             {/* Simplified cards for landing page */}
             <div className="card text-left p-8 flex flex-col h-full">
                <h3 className="text-lg font-bold">Free</h3>
                <div className="flex items-baseline my-4">
                  <span className="text-4xl font-extrabold">$0</span>
                  <span className="text-slate-500 ml-1">/month</span>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400 mb-8 flex-1">
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Up to 5 members</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Basic features</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Community support</li>
                </ul>
                <Link to="/register?plan=free" className="btn-secondary w-full text-center block py-3">Join Free</Link>
             </div>
             <div className="card text-left p-8 ring-2 ring-primary-500 flex flex-col h-full scale-105 bg-white dark:bg-slate-800 z-10 shadow-xl">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold">Pro</h3>
                  <span className="bg-primary-100 text-primary-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Most Popular</span>
                </div>
                <div className="flex items-baseline my-4">
                  <span className="text-4xl font-extrabold">$29</span>
                  <span className="text-slate-500 ml-1">/month</span>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400 mb-8 flex-1">
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Up to 50 members</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Advanced Analytics</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Priority Support</li>
                </ul>
                <Link to="/register?plan=pro" className="btn-primary w-full text-center block py-3">Start Pro</Link>
             </div>
             <div className="card text-left p-8 flex flex-col h-full">
                <h3 className="text-lg font-bold">Enterprise</h3>
                <div className="flex items-baseline my-4">
                  <span className="text-4xl font-extrabold">$99</span>
                  <span className="text-slate-500 ml-1">/month</span>
                </div>
                <ul className="space-y-3 text-slate-600 dark:text-slate-400 mb-8 flex-1">
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Unlimited members</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Custom integration</li>
                  <li className="flex items-center"><CheckCircle className="text-green-500 mr-2" size={16} /> Dedicated manager</li>
                </ul>
                <Link to="/register?plan=enterprise" className="btn-secondary w-full text-center block py-3">Contact Sales</Link>
             </div>
          </div>
        </div>
      </section>


      <footer className="py-10 border-t border-slate-200 dark:border-slate-800 text-center text-slate-500 text-sm">
        © 2026 SaaS Kit. Built with ❤️ for developers.
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }) => (
  <div className="card text-left hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

export default Landing;
