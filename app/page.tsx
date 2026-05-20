export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-4 pt-20 pb-16 text-center">
        <span className="mb-4 inline-block rounded-full bg-[#58a6ff]/10 px-4 py-1 text-sm font-medium text-[#58a6ff] border border-[#58a6ff]/20">
          AI-Powered Form Analysis
        </span>
        <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Perfect Your Workout Form with{' '}
          <span className="text-[#58a6ff]">Real-Time AI</span>
        </h1>
        <p className="mb-8 max-w-xl text-lg text-[#8b949e]">
          Point your phone camera at yourself while exercising. Our AI instantly detects your pose and gives live feedback on posture and technique — no trainer needed.
        </p>
        <a
          href={checkoutUrl}
          className="rounded-lg bg-[#58a6ff] px-8 py-3 text-base font-semibold text-[#0d1117] hover:bg-[#79b8ff] transition-colors"
        >
          Start Analyzing My Form
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">Cancel anytime · Works on any smartphone</p>

        {/* Mock phone UI */}
        <div className="mt-12 w-full max-w-xs rounded-3xl border border-[#30363d] bg-[#161b22] p-4 shadow-2xl">
          <div className="relative rounded-2xl bg-[#0d1117] overflow-hidden" style={{aspectRatio:'9/16', maxHeight:'320px'}}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-full border-2 border-[#58a6ff] flex items-center justify-center">
                <svg className="w-8 h-8 text-[#58a6ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div className="space-y-1 w-full px-4">
                <div className="flex items-center gap-2 rounded-lg bg-green-500/10 border border-green-500/30 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  <span className="text-xs text-green-400">Back straight ✓</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-yellow-400"></span>
                  <span className="text-xs text-yellow-400">Knees slightly inward</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-green-500/10 border border-green-500/30 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-green-400"></span>
                  <span className="text-xs text-green-400">Depth good ✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="flex flex-col items-center px-4 py-16">
        <h2 className="mb-2 text-2xl font-bold text-white">Simple Pricing</h2>
        <p className="mb-10 text-[#8b949e]">One plan, everything included</p>
        <div className="w-full max-w-sm rounded-2xl border border-[#58a6ff]/40 bg-[#161b22] p-8 shadow-lg shadow-[#58a6ff]/5">
          <div className="mb-1 text-sm font-medium text-[#58a6ff] uppercase tracking-wider">Pro</div>
          <div className="mb-1 flex items-end gap-1">
            <span className="text-4xl font-bold text-white">$12</span>
            <span className="mb-1 text-[#8b949e]">/month</span>
          </div>
          <p className="mb-6 text-sm text-[#8b949e]">Full access to AI form analysis</p>
          <ul className="mb-8 space-y-3 text-sm">
            {[
              'Real-time pose detection via camera',
              'Supports squats, deadlifts, push-ups & more',
              'Instant audio + visual feedback',
              'Session history & progress tracking',
              'Works offline (PWA)',
              'iOS & Android compatible',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <svg className="h-4 w-4 shrink-0 text-[#58a6ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full rounded-lg bg-[#58a6ff] py-3 text-center font-semibold text-[#0d1117] hover:bg-[#79b8ff] transition-colors"
          >
            Get Started — $12/mo
          </a>
          <p className="mt-3 text-center text-xs text-[#8b949e]">No contracts · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-2xl px-4 py-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-white">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'What exercises does it support?',
              a: 'Squats, deadlifts, push-ups, lunges, overhead press, and more. We continuously add new exercises based on user feedback.',
            },
            {
              q: 'Does it work without a gym membership?',
              a: 'Absolutely. It works anywhere you have space to exercise — home, gym, or outdoors. All you need is your smartphone.',
            },
            {
              q: 'Is my camera footage stored or shared?',
              a: 'No. All pose analysis runs entirely on your device using on-device AI. Your video never leaves your phone.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <h3 className="mb-2 font-semibold text-white">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        © {new Date().getFullYear()} WorkoutFormChecker. All rights reserved.
      </footer>
    </main>
  )
}
