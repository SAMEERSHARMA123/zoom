import { useNavigate } from "react-router-dom";
import { ArrowRight, Video, Users, Lock, Zap, Globe, BarChart3 } from "lucide-react";

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/50 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
              <span className="text-lg font-bold text-white">V</span>
            </div>
            <span className="text-xl font-bold text-white">VidConf</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-white transition-colors duration-200">
              Features
            </a>
            <a href="#security" className="text-slate-400 hover:text-white transition-colors duration-200">
              Security
            </a>
            <a href="#pricing" className="text-slate-400 hover:text-white transition-colors duration-200">
              Pricing
            </a>
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-6 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-blue-500/50 transition-all duration-200"
            >
              Get Started
            </button>
          </div>
          <button
            onClick={() => navigate("/register")}
            className="md:hidden px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/15 border border-blue-500/30 rounded-full mb-6">
            <span className="w-2 h-2 bg-blue-400 rounded-full" />
            <span className="text-sm font-medium text-blue-300">
              Professional Video Conferencing
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
            Connect with clarity and confidence
          </h1>

          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Enterprise-grade video conferencing with crystal-clear audio, secure connections, and features designed for modern teamwork.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button
              onClick={() => navigate("/register")}
              className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-blue-500/50 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 text-lg font-semibold text-white border border-slate-700 rounded-xl hover:bg-slate-800/50 transition-all duration-200">
              Watch Demo
            </button>
          </div>

          {/* Screenshot Placeholder */}
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-800/30 to-slate-900/30 backdrop-blur p-8 shadow-2xl overflow-hidden">
            <div className="aspect-video rounded-xl flex items-center justify-center overflow-hidden">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fbf568e2be9f04b0cb0befdfdf511a905%2F87b42bfb25b9439688d4f0f2e7660a49?format=webp&width=800"
                alt="Video conferencing interface"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900/50 to-black/30 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Powerful features for seamless collaboration
            </h2>
            <p className="text-lg text-slate-400">
              Everything you need for productive video meetings and webinars
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Video,
                title: "Crystal Clear Video",
                description: "High-definition video with adaptive bitrate technology for smooth streaming"
              },
              {
                icon: Users,
                title: "Large Groups",
                description: "Host meetings with up to 500 participants with support for HD video"
              },
              {
                icon: Lock,
                title: "Bank-Grade Security",
                description: "End-to-end encryption and compliance with enterprise security standards"
              },
              {
                icon: Zap,
                title: "Instant Setup",
                description: "No downloads required - join meetings directly from your browser"
              },
              {
                icon: Globe,
                title: "Global Infrastructure",
                description: "Low-latency servers across continents for optimal performance worldwide"
              },
              {
                icon: BarChart3,
                title: "Analytics & Reports",
                description: "Detailed meeting analytics and reporting for enterprise teams"
              }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/40 border border-slate-700/50 rounded-2xl hover:border-blue-500/30 hover:bg-slate-800/60 transition-all duration-300 backdrop-blur">
                <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">
                Security you can trust
              </h2>
              <p className="text-lg text-slate-400 mb-6">
                Your meetings are protected with the same encryption standards used by financial institutions worldwide.
              </p>
              <ul className="space-y-3">
                {[
                  "End-to-end encryption for all communications",
                  "GDPR, HIPAA, and SOC 2 compliance",
                  "Regular security audits by third parties",
                  "Data centers in multiple regions"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-slate-300">
                    <div className="w-2 h-2 bg-blue-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-slate-900/40 rounded-2xl p-12 flex items-center justify-center min-h-96 border border-slate-700/50">
              <Lock className="w-32 h-32 text-blue-500/40" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to transform your meetings?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Join thousands of companies using VidConf for secure, reliable video conferencing.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-blue-500/50 transition-all duration-200 inline-flex items-center gap-2 group"
          >
            Start Your Free Trial Today
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-4 sm:px-6 lg:px-8 py-12 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                <span className="text-sm font-bold text-white">V</span>
              </div>
              <span className="font-semibold text-white">VidConf</span>
            </div>
            <p className="text-slate-400 text-sm">
              © 2024 VidConf. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
