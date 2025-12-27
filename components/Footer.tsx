import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white">Pump Parade</h3>
            <p className="mt-4 text-sm text-slate-400">
              AI-powered cryptocurrency analysis and price predictions. Make smarter trading
              decisions with cutting-edge technology.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/tokens" className="text-sm text-slate-400 hover:text-white">
                  Tokens
                </Link>
              </li>
              <li>
                <Link href="/signals" className="text-sm text-slate-400 hover:text-white">
                  Signals
                </Link>
              </li>
              <li>
                <Link href="/predictions" className="text-sm text-slate-400 hover:text-white">
                  Predictions
                </Link>
              </li>
              <li>
                <Link href="/analysis" className="text-sm text-slate-400 hover:text-white">
                  Analysis
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Connect</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="https://twitter.com/pumpparade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 hover:text-white"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/pumpparade"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-400 hover:text-white"
                >
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-8">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} Pump Parade. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

