const features = [
  {
    title: "AI-Powered Analysis",
    description:
      "Advanced machine learning algorithms analyze market trends, patterns, and sentiment to provide actionable insights.",
    icon: "🤖",
  },
  {
    title: "Live Trading Signals",
    description:
      "Real-time alerts and signals based on technical analysis, helping you catch opportunities as they happen.",
    icon: "📊",
  },
  {
    title: "Price Predictions",
    description:
      "Get AI-driven price forecasts for cryptocurrencies with confidence intervals and trend analysis.",
    icon: "📈",
  },
  {
    title: "Market Sentiment",
    description:
      "Track social media sentiment, news impact, and community mood across multiple platforms.",
    icon: "💬",
  },
  {
    title: "Technical Analysis",
    description:
      "Comprehensive chart analysis with indicators, patterns, and automated technical analysis tools.",
    icon: "🔍",
  },
  {
    title: "DeFi Insights",
    description:
      "Deep dive into DeFi protocols, tokenomics, and on-chain metrics for informed decision-making.",
    icon: "⚡",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Everything you need for smarter crypto trading
        </h2>
        <p className="mt-4 text-lg text-slate-400">
          Powerful tools and insights to help you navigate the crypto markets with confidence.
        </p>
      </div>

      <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
        {features.map((feature, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-800 bg-slate-800/50 p-6 transition-all hover:border-slate-700 hover:bg-slate-800"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-2 text-slate-400">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

