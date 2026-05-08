import React from 'react'
import FeatureCard from '../components/landing/FeatureCard.jsx'
import Button from '../components/ui/Button.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'
import PremiumHero from '../components/landing/PremiumHero.jsx'
import SectionHeading from '../components/landing/SectionHeading.jsx'
import GlowPill from '../components/landing/GlowPill.jsx'

export default function LandingPage() {
  return (
    <main className="pt-20">
      <PremiumHero />

      <section id="features" className="relative py-20">
        <div className="w-full px-6 sm:px-20">
          <SectionHeading
            eyebrow="Premium experience"
            title="Everything you need to practice"
            description="A modern SaaS-style interview workspace with micro-interactions, real-time coaching, and analysis that helps you improve every run."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard icon="🎙️" title="Voice-first" desc="Speak naturally. The UI guides you with real-time feedback." />
            <FeatureCard icon="✨" title="Instant AI feedback" desc="Good/Wrong verdicts with one-line explanations you can act on." />
            <FeatureCard icon="📊" title="Actionable results" desc="Scores + suggestions so you know exactly what to practice next." />
          </div>

          <div className="mt-10 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <GlowPill>Built for focus • Designed for speed</GlowPill>
            <a href="/interview">
              <Button variant="gradient" className="w-full md:w-auto">
                Start Interview
                <span className="ml-1">→</span>
              </Button>
            </a>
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
                  Timer + question panel + mock camera + real-time indicators—organized so you stay in the conversation.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs rounded-full bg-emerald-400/10 border border-emerald-300/20 text-emerald-200 hover:bg-emerald-400/15 transition">Micro-interactions</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-sky-400/10 border border-sky-300/20 text-sky-200 hover:bg-sky-400/15 transition">Responsive layout</span>
                  <span className="px-3 py-1 text-xs rounded-full bg-indigo-400/10 border border-indigo-300/20 text-indigo-200 hover:bg-indigo-400/15 transition">Premium styling</span>
                </div>
              </GlassCard>
            </div>

            <div className="lg:col-span-5">
              <div className="glass p-10">
                <h3 className="text-2xl font-bold">Ready to practice?</h3>
                <p className="mt-3 text-gray-300/90">Start now and get AI feedback for each answer.</p>
                <div className="mt-6">
                  <a href="/interview">
                    <Button variant="gradient" className="w-full">
                      Start Interview
                    </Button>
                  </a>
                </div>
                <p className="mt-3 text-xs text-gray-400">Tip: speak steadily; clarity beats speed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}


