export default function LuxuryFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0f0f0f] text-neutral-200">
      {/* Background Text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <h1 className="select-none text-[20vw] md:text-[16vw] font-extrabold tracking-tight text-white/5">
          MENSWEAR
        </h1>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 py-24">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-3">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold tracking-wide">
              MENSWEAR
            </h2>
            <p className="max-w-sm text-sm text-neutral-400 leading-relaxed">
              Thoughtfully made clothing designed for everyday wear —
              durable, refined, and built to last.
            </p>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div className="flex flex-col gap-3">
              <span className="text-neutral-500">Shop</span>
              <a className="hover:text-white transition">Shirts</a>
              <a className="hover:text-white transition">Jackets</a>
              <a className="hover:text-white transition">Cardigans</a>
              <a className="hover:text-white transition">Menswear</a>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-neutral-500">Company</span>
              <a className="hover:text-white transition">About</a>
              <a className="hover:text-white transition">Craft</a>
              <a className="hover:text-white transition">Sustainability</a>
              <a className="hover:text-white transition">Contact</a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <span className="text-sm text-neutral-500">
              Stay Updated
            </span>

            <div className="flex overflow-hidden rounded-full border border-white/20">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-transparent px-5 py-3 text-sm outline-none placeholder:text-neutral-500"
              />
              <button className="bg-white px-6 text-sm font-medium text-black hover:bg-neutral-200 transition">
                Join
              </button>
            </div>

            <p className="text-xs text-neutral-500">
              No spam. Just thoughtful updates.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-xs text-neutral-500 md:flex-row">
          <span>© {new Date().getFullYear()} Menswear. All rights reserved.</span>

          <div className="flex gap-6">
            <a className="hover:text-white transition">Privacy</a>
            <a className="hover:text-white transition">Terms</a>
            <a className="hover:text-white transition">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
