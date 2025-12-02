"use client"

import { useState, useEffect } from 'react';
import { Sparkles, BarChart3, Zap, Shield, ArrowRight, Menu, X } from 'lucide-react';
import { DotPattern } from '@/components/ui/dot-pattern';
import { cn } from '@/lib/utils';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "AI-Powered Insights",
      description: "Get automated analysis and recommendations from your data"
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Smart Analytics",
      description: "Visualize trends and patterns with intelligent charts"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Lightning Fast",
      description: "Process large datasets instantly with optimized performance"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Secure & Private",
      description: "Your data stays protected with enterprise-grade security"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-gray-900">SheetXL</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-green-600 transition-colors">Features</a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-green-600 transition-colors">Pricing</a>
              <a href="#about" className="text-sm text-gray-600 hover:text-green-600 transition-colors">About</a>
              <button className="text-sm text-gray-600 hover:text-green-600 transition-colors">Sign In</button>
              <button className="px-4 py-2 bg-green-700 text-white text-sm rounded-lg hover:bg-green-800 transition-all duration-300">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
              <a href="#features" className="block text-sm text-gray-600 hover:text-green-600">Features</a>
              <a href="#pricing" className="block text-sm text-gray-600 hover:text-green-600">Pricing</a>
              <a href="#about" className="block text-sm text-gray-600 hover:text-green-600">About</a>
              <button className="block w-full text-left text-sm text-gray-600 hover:text-green-600">Sign In</button>
              <button className="w-full px-4 py-2 bg-linear-to-r from-green-600 to-green-500 text-white text-sm rounded-lg">
                Get Started
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* -------------------------------------------------- */}
         <div className=" relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg">
  <DotPattern
    className={cn(
      "absolute inset-0 h-full w-full",
      "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
    )}
  />
  
  <div className="relative z-10 flex flex-col items-center">
    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full text-xs mb-4 animate-in fade-in slide-in-from-top-3 duration-500 border border-green-200">
      <Sparkles className="w-3 h-3" />
      <span>AI-Powered Analytics</span>
    </div>
    
    <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-3 animate-in fade-in slide-in-from-top-4 duration-700 tracking-tight">
      Analyze Excel Data
      <br />
      <span className="text-green-700">
        10x Faster
      </span>
    </h1>
    
    <p className="text-sm md:text-base text-gray-600 mb-6 max-w-xl mx-auto animate-in fade-in slide-in-from-top-5 duration-900 text-center">
      Professional analytics platform that helps you understand your data better. 
      Upload, analyze, and get insights in seconds.
    </p>
    
    <div className="flex flex-col sm:flex-row gap-3 justify-center animate-in fade-in slide-in-from-bottom-3 duration-1000">
      <button className="group px-5 py-2 bg-green-700 text-white text-sm rounded-md hover:bg-green-800 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
        Start Free Trial
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
      <button className="px-5 py-2 bg-white text-gray-700 text-sm rounded-md border border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
        Watch Demo
      </button>
    </div>
  </div>
</div>

          {/* --------------------------------------------- */}

          {/* Hero Image Placeholder */}
          <div className="mt-12 animate-in fade-in zoom-in-95 duration-1000 delay-300">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-200 bg-white p-3">
              <div className="bg-gray-50 rounded-lg aspect-video flex items-center justify-center border border-gray-200">
                <div className="text-center">
                  <BarChart3 className="w-12 h-12 text-green-700 mx-auto mb-3" />
                  <p className="text-gray-500 text-xs">Dashboard Preview</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-2 tracking-tight">
              Everything you need to analyze smarter
            </h2>
            <p className="text-sm text-gray-600 max-w-xl mx-auto">
              Powerful features designed to make data analysis effortless and insightful
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-5 rounded-lg border border-gray-200 hover:border-green-700 hover:shadow-md transition-all duration-300 bg-white"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 bg-green-50 rounded-md flex items-center justify-center mb-3 text-green-700 border border-green-200 group-hover:bg-green-100 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1.5">{feature.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-green-700 rounded-2xl p-10 shadow-xl border border-green-800">
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-2 tracking-tight">
              Ready to transform your data?
            </h2>
            <p className="text-sm text-green-50 mb-6 max-w-lg mx-auto">
              Join thousands of analysts using SheetXL for better data insights
            </p>
            <button className="px-6 py-2.5 bg-white text-green-700 text-sm rounded-md font-medium hover:bg-gray-50 hover:shadow-lg transition-all duration-300">
              Start Your Free Trial
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">SheetXL</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2024 SheetXL. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}