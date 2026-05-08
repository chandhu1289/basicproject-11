import React from 'react'
import GlassCard from '../components/ui/GlassCard.jsx'
import FeatureCard from '../components/landing/FeatureCard.jsx'
import Button from '../components/ui/Button.jsx'

export default function LandingPage() {
  return (
    <main className="pt-20">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-grid-neon" />
          <div className="absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_70%)]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:70px_70px]" />
          </div>
        </div>

        <div className="relative z-10 w-full px-6 sm:px-20">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200/90 backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_22px_rgba(99,102,241,0.65)]" />
              <span className="text-xs sm:text-sm tracking-wide">Scroll-driven cinematic practice</span>
            </div>

            <h1 className="mt-6 text-4xl sm:text-6xl font-bold leading-tight">
              <span className="block text-white">Get Interview-Ready</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-fuchsia-300">
                with AI Powered Practice
              </span>
            </h1>

            <p className="mt-5 text-gray-300/90 text-base sm:text-lg leading-relaxed">
              Practice real interview questions, get instant AI feedback, and build
              confidence with a premium, interactive experience.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <a href="/interview" className="group">
                <Button variant="primary" className="w-full sm:w-auto">
                  Start an Interview
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </Button>
              </a>
              <a href="#features" className="group">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Explore Features
                  <span className="ml-1 transition-transform group-hover:translate-y-[-1px]">↗</span>
                </Button>
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-gray-400">
              <div className="text-sm">
                <div className="text-white text-lg font-semibold">5</div>
                <div>questions per session</div>
              </div>
              <div className="h-12 w-px bg-white/10" />
              <div className="text-sm">
                <div className="text-white text-lg font-semibold">Live</div>
                <div>AI feedback via voice</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="relative py-20">
        <div className="w-full px-6 sm:px-20">
          <div className="text-center mb-12">
            <div className="text-indigo-300 text-sm tracking-widest uppercase">Premium experience</div>
            <h2 className="mt-3 text-3xl font-bold">Everything you need to practice</h2>
            <p className="mt-4 text-gray-300/90 max-w-2xl mx-auto">
              Clean layout, modern micro-interactions, and AI-driven interview
              guidance—designed to feel like a SaaS product.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard icon="🎙️" title="Voice-first" desc="Speak answers naturally. The UI guides you with real-time feedback." />
            <FeatureCard icon="✨" title="Real-time AI feedback" desc="Get instant ‘Good/Wrong’ insights and one-line explanations." />
            <FeatureCard icon="📊" title="Actionable results" desc="View your performance summary and improvement suggestions." />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="w-full px-6 sm:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <GlassCard className="p-10">
                <div className="text-indigo-300 text-sm tracking-widest uppercase">Designed for focus</div>
                <h3 className="mt-3 text-3xl font-bold">A cleaner interview flow</h3>
                <p className="mt-4 text-gray-300/90 leading-relaxed">
                  Timer, question panel, mock camera UI, and feedback indicators are
                  built to reduce cognitive load and keep you in the flow.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs rounded-full bg-emerald-400/10 border border-emerald-300/20 text-emerald-200">Micro-interactions</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-sky-400/10 border border-sky-300/20 text-sky-200">Responsive layout</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-indigo-400/10 border border-indigo-300/20 text-indigo-200">Premium styling</span>
                </div>
              </GlassCard>
            </div>
            <div className="lg:col-span-5">
              <div className="glass p-10">
                <h3 className="text-2xl font-bold">Ready to practice?</h3>
                <p className="mt-3 text-gray-300/90">Start now and get AI feedback for each answer.</p>
                <div className="mt-6">
                  <a href="/interview">
                    <Button variant="gradient" className="w-full">Start Interview</Button>
                  </a>
                </div>
                <p className="mt-3 text-xs text-gray-400">Tip: keep speaking. The AI will respond per question.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

