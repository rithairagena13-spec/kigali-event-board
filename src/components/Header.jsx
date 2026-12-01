
export default function Header() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 px-6 py-20 text-center text-white">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-3xl">
        <span className="mb-6 inline-block rounded-full border border-teal-400/30 bg-teal-400/10 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-teal-300">
          DISCOVER · CONNECT · PARTICIPATE
        </span>

        <h1 className="mb-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
          Kigali Events <span className="text-teal-400">Board</span>
        </h1>

        <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Explore exciting events, discover new opportunities, and connect
          with people across Kigali.
        </p>

        <div className="mx-auto mt-8 h-1 w-20 rounded-full bg-teal-400" />
      </div>
    </header>
  );
}
