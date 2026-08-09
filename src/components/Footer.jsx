const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-slate-950/95 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">MovieExplorer</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            Discover new releases, save favorites, and explore movie details with a sleek, modern footer.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-sm sm:items-end">
          <div className="flex flex-wrap items-center gap-3 text-slate-500">
            <span className="inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              Explore
            </span>
            <span className="inline-flex items-center gap-2 text-slate-400">
              <span className="text-cyan-300">★</span> Favorites
            </span>
            <span className="inline-flex items-center gap-2 text-slate-400">
              <span className="text-cyan-300">🎬</span> Details
            </span>
          </div>
          <p className="text-slate-500">© {year} MovieExplorer. Built for movie lovers.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
