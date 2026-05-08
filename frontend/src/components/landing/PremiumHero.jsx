import React from 'react'
import { motion } from 'framer-motion'
import Button from '../ui/Button.jsx'

export default function PremiumHero() {
  return (
    <section className="relative min-h-[88vh] pt-24 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,transparent_70%)]">
          <div className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute top-16 -right-20 h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-fuchsia-500/10 blur-3xl" />
        </div>
        <div className="absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black_0%,black_25%,transparent_70%)]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>
      </div>

      <div className="relative z-10 w-full px-6 sm:px-20">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-200/90 backdrop-blur">
              <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_22px_rgba(99,102,241,0.65)]" />
              <span className="text-xs sm:text-sm tracking-wide">Cinematic AI interview practice</span>
            </div>

            <h1 className="mt-8 text-4xl sm:text-6xl font-bold leading-tight">
              <span className="block text-white">Ace your next interview</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-400 to-fuchsia-300">
                with premium AI coaching
              </span>
            </h1>

            <p className="mt-5 text-gray-300/90 text-base sm:text-lg leading-relaxed">
              Speak naturally, get instant feedback, and track your progress with an analysis screen built for
              improvement.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <a href="/interview" className="group">
                  <Button variant="primary" className="w-full sm:w-auto">
                    Start an Interview
                    <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                  </Button>
                </a>
              </motion.div>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <a href="#features" className="group">
                  <Button variant="secondary" className="w-full sm:w-auto">
                    Explore Features
                    <span className="ml-1 transition-transform group-hover:translate-y-[-1px]">↗</span>
                  </Button>
                </a>
              </motion.div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
                <div className="text-indigo-200 text-2xl font-bold">5</div>
                <div className="text-gray-300/90 text-sm mt-1">Questions per session</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
                <div className="text-indigo-200 text-2xl font-bold">Real-time</div>
                <div className="text-gray-300/90 text-sm mt-1">AI feedback via voice</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-4">
                <div className="text-indigo-200 text-2xl font-bold">Insights</div>
                <div className="text-gray-300/90 text-sm mt-1">Scores + suggestions</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

