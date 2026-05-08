import React from 'react'

export default function MockCameraFrame({ isRecording = false }) {
  return (
    <div className="mt-3 relative rounded-xl overflow-hidden border border-white/10 bg-black/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.40),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(34,211,238,0.18),transparent_50%)]" />
      <div className="relative p-5">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Candidate frame</div>
          <div className="text-xs text-gray-300/80">{isRecording ? 'LIVE' : 'READY'}</div>
        </div>

        <div className="mt-4 h-1 w-24 rounded-full bg-white/10 overflow-hidden">
          <div
            className={
              'h-full rounded-full bg-gradient-to-r from-indigo-400 to-sky-400 ' +
              (isRecording ? 'animate-pulse' : 'opacity-60')
            }
          />
        </div>

        <div className="mt-3 text-xs text-gray-300/80">
          {isRecording ? 'Recording audio…' : 'Click “Start Recording” to begin.'}
        </div>
      </div>
    </div>
  )
}

