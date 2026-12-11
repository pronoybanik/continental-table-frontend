const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section className="mt-24">
      {/* Main Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        {/* Decorative gradient blobs */}
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-orange-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-screen-2xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Brand */}
            <aside className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-400 via-rose-400 to-amber-400 flex items-center justify-center text-3xl shadow-lg shadow-orange-500/30">
                  🍽️
                </div>
                <div>
                  <p className="font-extrabold text-2xl bg-gradient-to-r from-orange-300 to-rose-300 bg-clip-text text-transparent">
                    Continental Table
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-300">
                    Fresh • Bright • Delicious
                  </p>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                Serving vibrant, fresh continental cuisine with love since 1992.
                Taste the sunshine in every bite!
              </p>
              <div className="flex gap-3 pt-2">
                <a className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-orange-400 hover:to-rose-400 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer" aria-label="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.394-1.555-3.178 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.549z"></path>
                  </svg>
                </a>
                <a className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-orange-400 hover:to-rose-400 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer" aria-label="YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                  </svg>
                </a>
                <a className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-br hover:from-orange-400 hover:to-rose-400 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" className="fill-current">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
                  </svg>
                </a>
              </div>
            </aside>

            {/* Quick Links */}
            <nav className="space-y-4">
              <h6 className="font-extrabold text-lg text-white">Explore</h6>
              <div className="flex flex-col gap-2 text-slate-300">
                <a href="/" className="hover:text-orange-300 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                  <span className="text-orange-400">›</span> Home
                </a>
                <a href="/menu" className="hover:text-orange-300 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                  <span className="text-orange-400">›</span> Our Menu
                </a>
                <a href="/order" className="hover:text-orange-300 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                  <span className="text-orange-400">›</span> Order Food
                </a>
                <a href="/login" className="hover:text-orange-300 hover:translate-x-1 transition-all duration-300 inline-flex items-center gap-2">
                  <span className="text-orange-400">›</span> Login
                </a>
              </div>
            </nav>

            {/* Contact */}
            <nav className="space-y-4">
              <h6 className="font-extrabold text-lg text-white">Visit Us</h6>
              <div className="space-y-3 text-slate-300">
                <p className="flex items-start gap-3">
                  <span className="text-teal-300 mt-0.5">📍</span>
                  <span>123 Flavor Street, Culinary District<br />Open Daily 10:00 AM – 10:00 PM</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-teal-300">📞</span>
                  <span>+1 (555) 123-4567</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-teal-300">✉️</span>
                  <span>hello@continentaltable.com</span>
                </p>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 border border-teal-400/30 text-teal-200 text-xs font-bold px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
                  Now Open • Dine-in & Takeaway
                </span>
              </div>
            </nav>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <p>Copyright ©{currentYear} Continental Table Restaurant. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Made with <span className="text-rose-400">❤️</span> and fresh ingredients
            </p>
          </div>
        </div>

        {/* Bottom gradient bar */}
        <div className="h-1.5 bg-gradient-to-r from-orange-400 via-rose-400 to-teal-400 relative z-10"></div>
      </footer>
    </section>
  );
};

export default Footer;
