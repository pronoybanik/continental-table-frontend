import { Link } from "react-router-dom";
import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import featuredImage from "../../../assets/home/featured.jpg";

const Featured = () => {
  return (
    <section
      className="relative bg-cover bg-fixed bg-center py-20 my-24 text-white overflow-hidden"
      style={{ backgroundImage: `url(${featuredImage})` }}
    >
      {/* Vibrant gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/80 via-rose-900/60 to-teal-900/70"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>

      {/* Decorative glowing orbs */}
      <div className="absolute top-10 left-[15%] w-40 h-40 bg-amber-400/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-[15%] w-48 h-48 bg-teal-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8">
        <SectionTitle heading="From Our Menu" subHeading="✨ Check It Out" dark />

        <div className="flex flex-col lg:flex-row gap-10 items-center max-w-screen-lg mx-auto mt-12">
          {/* Image card */}
          <div className="relative group shrink-0 w-full lg:w-[55%]">
            <div className="absolute -inset-2 bg-gradient-to-r from-orange-400 via-rose-400 to-teal-400 rounded-[2rem] blur-lg opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
            <img
              src={featuredImage}
              alt="Featured Dish"
              className="relative w-full h-80 object-cover rounded-[2rem] shadow-2xl group-hover:scale-[1.02] transition-transform duration-500"
            />
            <span className="absolute -top-3 -right-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-extrabold text-sm px-4 py-2 rounded-full shadow-xl rotate-3">
              ⭐ Featured Dish
            </span>
            <span className="absolute bottom-4 left-4 bg-white/90 backdrop-blur text-slate-800 font-bold text-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              🔥 Chef&rsquo;s Special Today
            </span>
          </div>

          {/* Content */}
          <div className="max-w-xl text-center lg:text-left">
            <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/25 text-amber-200 font-bold text-sm px-4 py-1.5 rounded-full">
              📅 March 20, 2023 • Limited Time
            </span>
            <h2 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight">
              Where Can I Get
              <span className="block bg-gradient-to-r from-amber-300 to-rose-300 bg-clip-text text-transparent">
                Something This Good?
              </span>
            </h2>
            <p className="mt-4 text-lg text-white/85 leading-relaxed">
              Right here! Our featured plate is packed with sun-ripened ingredients,
              bold continental spices, and a whole lot of love. One bite and you&rsquo;ll
              be planning your next visit.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5 justify-center lg:justify-start">
              {["🌿 Fresh Herbs", "🔥 Wood-Fired", "🧀 Premium Cheese", "🍋 Zesty Finish"].map((chip) => (
                <span key={chip} className="bg-white/10 backdrop-blur border border-white/20 text-white text-sm font-semibold px-3.5 py-1.5 rounded-full">
                  {chip}
                </span>
              ))}
            </div>

            <Link
              to="/order"
              className="group mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-extrabold px-9 py-4 rounded-full shadow-2xl shadow-orange-500/40 hover:shadow-orange-400/60 hover:-translate-y-1 transition-all duration-300 uppercase tracking-wide text-sm"
            >
              Order Now
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;
