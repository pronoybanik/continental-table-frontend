import { Parallax } from "react-parallax";

const Cover = ({ bgImage, title, subTitle }) => {
  return (
    <div>
      <Parallax
        blur={{ min: -50, max: 50 }}
        bgImage={bgImage}
        bgImageAlt="Restaurant cover"
        strength={-200}
      >
        <div
          className="hero h-[600px] relative overflow-hidden"
          style={{ backgroundImage: `url("${bgImage}")`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
          {/* Vibrant gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/70 via-rose-500/50 to-teal-500/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

          {/* Decorative circles */}
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 backdrop-blur-sm"></div>
          <div className="absolute bottom-16 right-16 w-24 h-24 rounded-full bg-amber-300/20"></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-orange-400/20"></div>

          <div className="hero-content text-center text-white relative z-10">
            <div className="max-w-3xl">
              <span className="inline-block bg-white/20 backdrop-blur-md text-white font-semibold text-sm px-5 py-2 rounded-full border border-white/30 mb-6 tracking-wide uppercase">
                {subTitle}
              </span>
              <h1 className="mb-6 text-6xl md:text-7xl font-extrabold uppercase tracking-tight drop-shadow-lg">
                {title}
              </h1>
              <div className="flex items-center justify-center gap-3">
                <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-amber-300 to-orange-400"></span>
                <span className="text-2xl">🍽️</span>
                <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-orange-400 to-amber-300"></span>
              </div>
            </div>
          </div>
        </div>
      </Parallax>
    </div>
  );
};

export default Cover;
