export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-950 to-slate-900">
      <h1 className="text-5xl md:text-7xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
        StockFlex
      </h1>
      <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl text-center">
        Decentralized stock trading platform • Connect wallet • Pay fees in USDC • Trade tokenized stocks
      </p>
      <div className="flex flex-col sm:flex-row gap-6">
        <a
          href="/dashboard"
          className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-medium text-lg"
        >
          Go to Dashboard
        </a>
        <a
          href="/ipo"
          className="px-8 py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-medium text-lg"
        >
          Submit IPO
        </a>
      </div>
    </main>
  );
}
