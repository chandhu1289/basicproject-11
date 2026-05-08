import React, { useEffect, useState } from 'react'
import GlassCard from '../components/ui/GlassCard.jsx'
import Button from '../components/ui/Button.jsx'

export default function ResultPage() {
  const [state, setState] = useState({
    loaded: false,
    loading: true,
    error: null,
    data: null,
  })

  useEffect(() => {
    let cancelled = false

    const run = async () => {
      try {
        const r = await fetch('/api/result')
        if (!r.ok) throw new Error('Bad response')
        const json = await r.json()

        // Backend returns: { result: userResult }
        const payload = json?.result ?? json ?? {}

        if (!cancelled) {
          setState({ loaded: true, loading: false, error: null, data: payload })
        }
      } catch (e) {
        if (!cancelled) {
          setState({
            loaded: true,
            loading: false,
            error: 'Results endpoint not available. Finish an interview first.',
            data: null,
          })
        }
      }
    }

    run()
    return () => {
      cancelled = true
    }
  }, [])

  const overallScore = state?.data?.overallScore
  const clarity = state?.data?.clarity
  const confidence = state?.data?.confidence

  const scorePct = Number.isFinite(Number(overallScore)) ? Number(overallScore) : 0
  const clarityPct = Number.isFinite(Number(clarity)) ? Number(clarity) : 0
  const confidencePct = Number.isFinite(Number(confidence)) ? Number(confidence) : 0

  const note = state?.data?.note
  const feedback = state?.data?.feedback
  const suggestions = state?.data?.suggestions


  return (
    <main className="pt-24 pb-16">
      <div className="w-full px-6 sm:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="text-indigo-300 text-sm tracking-widest uppercase">Results</div>
              <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Your performance summary</h1>
              <p className="mt-3 text-gray-300/90 max-w-2xl">
                {state?.loading
                  ? 'Loading your results…'
                  : state?.error
                    ? state.error
                    : note || 'AI insights will appear here after you finish the interview.'}
              </p>

            </div>
            <div className="text-gray-400 text-sm">Premium UI • AI coaching</div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-7">
              <div className="text-xs text-gray-400">Overall</div>
              <div className="mt-2 text-3xl font-bold text-indigo-200">{scorePct}%</div>
              <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-sky-500"
                  style={{ width: `${scorePct}%` }}
                />
              </div>

              <div className="mt-3 text-sm text-gray-300/90">Balanced clarity + delivery</div>
            </GlassCard>

            <GlassCard className="p-7">
              <div className="text-xs text-gray-400">Clarity</div>
              <div className="mt-2 text-3xl font-bold text-sky-200">{clarityPct}%</div>
              <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-indigo-500"
                  style={{ width: `${clarityPct}%` }}
                />
              </div>

              <div className="mt-3 text-sm text-gray-300/90">Structure and correctness</div>
            </GlassCard>

            <GlassCard className="p-7">
              <div className="text-xs text-gray-400">Confidence</div>
              <div className="mt-2 text-3xl font-bold text-fuchsia-200">{confidencePct}%</div>
              <div className="mt-3 h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                <div className="h-full bg-gradient-to-r from-fuchsia-500 to-sky-500" style={{ width: `${confidencePct}%` }} />
              </div>
              <div className="mt-3 text-sm text-gray-300/90">Pacing and tone</div>

            </GlassCard>
          </div>

          <div className="mt-10">
            <GlassCard className="p-10">
              <div className="flex items-center justify-between gap-6 flex-wrap">
                <h2 className="text-xl font-semibold">Action plan</h2>
                <div className="text-xs text-gray-400">Next steps for your next run</div>
              </div>

              <ul className="mt-4 space-y-3 text-gray-300/90 text-sm">
                {Array.isArray(suggestions) && suggestions.length ? (
                  suggestions.map((s, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)]" />
                      {s || 'Next improvement'}
                    </li>
                  ))
                ) : (
                  <>
                    <li className="flex gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)]" />
                      Add one concrete example for each answer.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)]" />
                      End with a 1-sentence summary.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.6)]" />
                      Practice calm delivery—use pauses.
                    </li>
                  </>
                )}
              </ul>


              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href="/interview" className="flex-1">
                  <Button variant="primary" className="w-full">Practice Again</Button>
                </a>
                <a href="/home" className="flex-1">
                  <Button variant="secondary" className="w-full">Back to Dashboard</Button>
                </a>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </main>
  )
}

