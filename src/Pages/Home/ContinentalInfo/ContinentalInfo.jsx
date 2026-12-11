import bgImage from "../../../assets/home/chef-service.jpg";

const ContinentalInfo = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-4 lg:px-8 my-10">
      <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-orange-200/50">
        <img src={bgImage} alt="Chef Service" className="w-full h-[520px] md:h-[460px] object-cover" />
        {/* Vibrant overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 via-transparent to-orange-900/30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

        {/* Floating badges */}
        <span className="absolute top-6 left-6 bg-white/90 backdrop-blur text-orange-600 font-bold text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
          👨‍🍳 Chef Crafted
        </span>
        <span className="absolute top-6 right-6 bg-white/90 backdrop-blur text-teal-600 font-bold text-sm px-4 py-2 rounded-full shadow-lg hidden sm:flex items-center gap-2">
          🌿 Farm Fresh
        </span>

        <div className="absolute inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 bottom-6 md:bottom-8 md:w-[720px]">
          <div className="relative bg-white/95 backdrop-blur-xl rounded-[2rem] text-center px-6 py-8 md:px-10 shadow-2xl border border-white/60">
            {/* Gradient top accent */}
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-500 to-rose-500 text-white text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
              Welcome to Continental Table
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold mt-3 bg-gradient-to-r from-orange-600 via-rose-500 to-teal-600 bg-clip-text text-transparent tracking-tight">
              Continental Table
            </h1>
            <p className="mt-4 text-slate-600 leading-relaxed text-base md:text-lg">
              A cheerful table full of color and flavor! From sizzling pizzas to crisp garden salads,
              every plate is made fresh, served bright, and guaranteed to make you smile.
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {["🍕 Wood-fired Pizzas", "🥗 Garden Fresh", "🍲 Cozy Soups", "🍰 Sweet Desserts"].map((chip) => (
                <span key={chip} className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 text-orange-700 text-sm font-bold px-3.5 py-1.5 rounded-full hover:scale-105 transition-transform duration-300 cursor-default">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContinentalInfo;
