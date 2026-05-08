import React, { useEffect, useMemo, useRef, useState } from 'react'
import GlassCard from '../components/ui/GlassCard.jsx'
import Button from '../components/ui/Button.jsx'
import TimerPill from '../components/interview/TimerPill.jsx'
import MockCameraFrame from '../components/interview/MockCameraFrame.jsx'
import FeedbackIndicator from '../components/interview/FeedbackIndicator.jsx'

const QUESTIONS = [
  { question: 'What is HTML? Explain in simple terms.' },
  { question: 'What is CSS? How does it differ from HTML?' },
  { question: 'What is JavaScript? Give an example of where you use it.' },
  { question: 'What is Node.js and why would you use it?' },
  { question: 'What is an API?' },
]

function speak(text) {
  if (!text) return
  if (!('speechSynthesis' in window)) return
  try {
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(String(text))
    u.lang = 'en-US'
    window.speechSynthesis.speak(u)
  } catch {
    // ignore
  }
}

export default function InterviewPage() {
  const [qIndex, setQIndex] = useState(0)
  const [listening, setListening] = useState(false)
  const [status, setStatus] = useState('')
  const [transcript, setTranscript] = useState('')
  const [feedback, setFeedback] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const recognitionRef = useRef(null)

  const current = useMemo(() => QUESTIONS[Math.min(qIndex, QUESTIONS.length - 1)], [qIndex])

  const endInterview = async () => {
    try {
      const payload = {
        qCount: QUESTIONS.length,
        answers: QUESTIONS.map((q, i) => ({
          question: q.question,
          transcript: i === qIndex ? transcript : '',
          feedback: i === qIndex ? feedback : '',
        })),
      }

      await fetch('/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {})
    } finally {
      window.location.href = '/result'
    }
  }

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setStatus('❌ Speech recognition not supported in this browser.')
      return
    }

    try {
      recognitionRef.current?.stop?.()
    } catch {
      // ignore
    }

    const recognition = new SpeechRecognition()
    recognitionRef.current = recognition

    recognition.lang = 'en-US'
    recognition.continuous = false
    recognition.interimResults = false

    setListening(true)
    setStatus('🎤 Listening...')
    setTranscript('')
    setFeedback('')

    recognition.onresult = async (event) => {
      const text = event?.results?.[0]?.[0]?.transcript || ''
      setTranscript(text)
      setStatus('⏳ Evaluating...')

      try {
        setSubmitting(true)
        const resp = await fetch('/check-answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: current.question, answer: text }),
        })

        if (!resp.ok) throw new Error('AI Error')
        const data = await resp.json()
        const f = data?.feedback || ''
        setFeedback(f)
        setStatus('✅ Feedback ready')
        speak(f)
      } catch {
        setStatus('⚠️ Failed to get AI feedback. Please try again.')
      } finally {
        setSubmitting(false)
      }
    }

    recognition.onerror = (event) => {
      const err = event?.error || 'unknown error'
      if (err === 'not-allowed') setStatus('❌ Mic permission denied')
      else if (err === 'no-speech') setStatus('⚠️ No speech detected, try again')
      else setStatus(`Error: ${err}`)

      setListening(false)
    }

    recognition.onend = () => setListening(false)

    recognition.start()
    speak(current.question)
  }

  const nextQuestion = async () => {
    const isLast = qIndex >= QUESTIONS.length - 1
    if (isLast) {
      await endInterview()
      return
    }

    setQIndex((v) => v + 1)
    setTranscript('')
    setFeedback('')
    setStatus('')
  }

  useEffect(() => {
    speak(current.question)
  }, [current.question])

  return (
    <main className="pt-24 pb-16">
      <div className="w-full px-6 sm:px-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start justify-between gap-6 flex-wrap">
            <div>
              <div className="text-indigo-300 text-sm tracking-widest uppercase">Interview</div>
              <h1 className="mt-3 text-3xl sm:text-4xl font-bold">Mock session</h1>
              <p className="mt-3 text-gray-300/90">Speak your answer. Get instant AI feedback.</p>
            </div>
            <TimerPill durationSeconds={75} isRunning={true} />
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <GlassCard className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-xl font-semibold">Question</h2>
                  <div className="text-xs text-gray-400">
                    {qIndex + 1}/{QUESTIONS.length}
                  </div>
                </div>

                <p className="mt-3 text-gray-300/90 leading-relaxed">{current.question}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    variant="primary"
                    onClick={startListening}
                    disabled={listening || submitting}
                    aria-label="Start recording"
                  >
                    {listening ? 'Listening…' : 'Start Recording'}
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={nextQuestion}
                    disabled={listening || submitting}
                  >
                    Skip
                  </Button>
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs text-gray-400">Your answer</div>
                  <p className="mt-2 text-sm text-gray-300/90 whitespace-pre-wrap min-h-[48px]">
                    {transcript ? transcript : '—'}
                  </p>
                </div>

                {status ? (
                  <div className="mt-4 text-sm text-gray-300/90">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_22px_rgba(99,102,241,0.55)]" />
                      {status}
                    </span>
                  </div>
                ) : null}

                <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-b from-indigo-500/10 to-transparent p-4">
                  <div className="text-xs text-gray-400">Mock camera</div>
                  <div className="mt-3 relative rounded-xl overflow-hidden border border-white/10 bg-black/30">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.40),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.18),transparent_50%)]" />
                    <div className="relative p-5">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold">Candidate frame</div>
                        <div className="text-xs text-gray-300/80">
                          {listening ? 'LIVE' : 'READY'}
                        </div>
                      </div>
                      <div className="mt-4 h-1 w-24 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={
                            'h-full rounded-full bg-gradient-to-r from-indigo-400 to-sky-400 ' +
                            (listening ? 'animate-pulse' : 'opacity-60')
                          }
                        />
                      </div>
                      <div className="mt-3 text-xs text-gray-300/80">
                        {listening ? 'Recording audio…' : 'Click “Start Recording” to begin.'}
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>

            <div className="lg:col-span-5">
              <GlassCard className="p-7">
                <h2 className="text-xl font-semibold">Real-time feedback</h2>
                <p className="mt-2 text-sm text-gray-300/90">
                  The AI will validate your answer and provide coaching.
                </p>

                <div className="mt-6 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-gray-400">Verdict</div>
                    <div className="mt-1 font-semibold text-emerald-200">
                      {feedback ? 'Feedback received' : '—'}
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-white/5 overflow-hidden border border-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 to-indigo-500"
                        style={{ width: feedback ? '100%' : '20%' }}
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-gray-400">Coaching</div>
                    <div className="mt-1 text-sm text-gray-300/90 whitespace-pre-wrap min-h-[72px]">
                      {feedback
                        ? feedback
                        : 'Get feedback after the transcript is captured.'}
                    </div>
                  </div>

                  {submitting ? (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <div className="text-xs text-gray-400">AI status</div>
                      <div className="mt-1 text-sm text-indigo-200">Evaluating…</div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-6">
                  <Button
                    variant="gradient"
                    className="w-full"
                    onClick={nextQuestion}
                    disabled={listening || submitting}
                  >
                    {qIndex >= QUESTIONS.length - 1 ? 'Finish Interview' : 'Next Question'}
                  </Button>
                </div>

                <div className="mt-3 text-xs text-gray-400">
                  Tip: speak clearly; shorter sentences often score better.
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

