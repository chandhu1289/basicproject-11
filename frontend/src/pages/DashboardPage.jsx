import React from 'react'
import Button from '../components/ui/Button.jsx'
import GlassCard from '../components/ui/GlassCard.jsx'

export default function DashboardPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="w-full px-6 sm:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <div className="text-indigo-300 text-sm tracking-widest uppercase">Dashboard</div>
              <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Your interview workspace</h1>
              <p className="mt-3 text-gray-300/90">Start a new session, track feedback, and improve your speaking.</p>
            </div>
            <div className="text-gray-400 text-sm">Premium UI • AI-driven practice</div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-7">
              <h3 className="text-lg font-semibold">Frontend Interview</h3>
              <p className="text-gray-300/90 text-sm mt-2">Practice frontend interview questions.</p>
              <a href="/interview" className="block mt-6"> 
                <Button variant="primary" className="w-full">Start</Button>
              </a>
            </GlassCard>
            <GlassCard className="p-7">
              <h3 className="text-lg font-semibold">Backend Interview</h3>
              <p className="text-gray-300/90 text-sm mt-2">Practice backend interview questions.</p>
              <a href="/interview" className="block mt-6">
                <Button variant="primary" className="w-full">Start</Button>
              </a>
            </GlassCard>
            <GlassCard className="p-7">
              <h3 className="text-lg font-semibold">HR Interview</h3>
              <p className="text-gray-300/90 text-sm mt-2">Practice HR interview questions.</p>
              <a href="/interview" className="block mt-6">
                <Button variant="primary" className="w-full">Start</Button>
              </a>
            </GlassCard>
          </div>

          <div className="mt-10">
            <GlassCard className="p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <h2 className="text-3xl font-bold">Ready to get feedback instantly?</h2>
                  <p className="mt-3 text-gray-300/90">Each answer is evaluated with AI and you’ll hear coaching right away.</p>
                </div>
                <div className="lg:col-span-5">
                  <a href="/interview" className="block">
                    <Button variant="gradient" className="w-full">Start Interview</Button>
                  </a>
                  <p className="mt-3 text-xs text-gray-400">Tip: use a calm voice; focus on clarity.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </main>
  )
}

