export default function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          AI-Powered Crypto
          <span className="block bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            Research Tools
          </span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-400 sm:text-xl">
          Smarter crypto trading with AI analysis, live signals, price predictions, and market
          sentiment tracking. Make informed decisions with cutting-edge technology.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button className="rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl">
            Start Analyzing
          </button>
          <button className="rounded-lg border border-slate-700 bg-slate-800/50 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-slate-800">
            View Features
          </button>
        </div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl">
        <div className="h-[500px] w-[500px] rounded-full bg-blue-500/20 opacity-50" />
      </div>
      <div className="absolute right-0 top-1/2 -z-10 -translate-y-1/2 blur-3xl">
        <div className="h-[400px] w-[400px] rounded-full bg-purple-500/20 opacity-50" />
      </div>
    </section>
  );
}

