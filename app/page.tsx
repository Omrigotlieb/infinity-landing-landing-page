'use client';

import { ArrowRight, Bot, Cpu, DollarSign, GitBranch, Layers, Sparkles, Zap, Calendar, Target, Rocket, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="h-8 w-8 text-purple-400" />
              <span className="text-purple-400 font-semibold">Infinity-AI</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 tracking-tight">
              The Factory of
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Factories
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
              Turn any idea into reality. Our autonomous AI agents break down your vision into tasks,
              execute them with precision, and deliver production-ready software — all with human feedback in the loop.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#waitlist"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all"
              >
                Join the Waitlist
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-semibold hover:bg-gray-800 transition-all"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What Can It Build? */}
      <section className="py-20 sm:py-28 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Build Anything
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From landing pages to complex integrations — tell us what you need, and our agents will build it.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Rocket, label: 'Landing Pages', desc: 'Marketing sites, portfolios, product launches' },
              { icon: Bot, label: 'Bots & Automations', desc: 'Tracking bots, notification systems, scrapers' },
              { icon: Calendar, label: 'Integrations', desc: 'Calendar sync, CRM, payment systems' },
              { icon: Target, label: 'Custom Tools', desc: 'Internal dashboards, analytics, workflows' },
            ].map((item, index) => (
              <div key={index} className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 transition-all">
                <item.icon className="h-8 w-8 text-purple-400 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">{item.label}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Three Pillars of Innovation
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our platform is built on three foundational pillars that enable truly autonomous software development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Self-Growing System */}
            <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 hover:border-blue-500/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Layers className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Self-Growing System</h3>
              <p className="text-gray-400">
                The system learns from every task, continuously improving its patterns, tools, and agent capabilities without manual intervention.
              </p>
            </div>

            {/* Agentic Orchestra */}
            <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 hover:border-purple-500/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Bot className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Agentic Orchestra</h3>
              <p className="text-gray-400">
                Specialized AI agents for each phase: Task Planner, Story Writer, TDD Agent, Developer, Code Reviewer, and more — working in perfect harmony.
              </p>
            </div>

            {/* Human in the Loop */}
            <div className="bg-gray-800/50 rounded-2xl p-8 border border-gray-700 hover:border-pink-500/50 transition-all group">
              <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">Human Feedback Loop</h3>
              <p className="text-gray-400">
                Stay in control. Review progress, provide feedback, and guide the system. Your vision, amplified by AI execution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From idea to deployment — our agents handle every step with calculated precision.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Target, label: 'Describe Your Idea', desc: 'Tell us what you want to build in plain language' },
              { icon: Cpu, label: 'Automated Planning', desc: 'AI breaks it into tasks with Gantt-style roadmap' },
              { icon: GitBranch, label: 'Agent Execution', desc: 'Specialized agents build, test, and review code' },
              { icon: Sparkles, label: 'Delivery', desc: 'Get production-ready output in its own repo' },
            ].map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold mb-4">
                    {index + 1}
                  </div>
                  <step.icon className="h-6 w-6 text-gray-400 mb-3" />
                  <h3 className="text-lg font-semibold text-white mb-2">{step.label}</h3>
                  <p className="text-gray-400 text-sm">{step.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Real-World Use Cases
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">&quot;Build me a mortgage rate tracker&quot;</h3>
              <p className="text-gray-400 mb-4">
                The system creates a bot that monitors bank rates, compares them, and sends you alerts when better deals appear.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">Web Scraping</span>
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">Notifications</span>
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">Scheduling</span>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl p-8 border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">&quot;Integrate my calendar with tasks&quot;</h3>
              <p className="text-gray-400 mb-4">
                The system builds a proactive assistant that syncs your calendar, suggests optimal task scheduling, and manages your time.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">Calendar API</span>
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">Task Management</span>
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-400">AI Planning</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 sm:py-28 bg-gray-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">12</div>
              <div className="text-gray-400">Workflow Stages</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">8+</div>
              <div className="text-gray-400">Specialized Agents</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-gray-400">Autonomous Operation</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2">∞</div>
              <div className="text-gray-400">Possibilities</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="waitlist" className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl p-12 border border-gray-700">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Build Anything?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Join the waitlist and be the first to experience the future of autonomous software development.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:from-blue-600 hover:to-purple-600 transition-all"
              >
                Join Waitlist
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-400" />
              <span className="text-white font-semibold">Infinity-AI</span>
            </div>
            <div className="text-gray-500 text-sm">
              © 2026 Infinity-AI. The Factory of Factories.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
