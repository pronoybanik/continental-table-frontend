import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Link } from "react-router-dom";
import imageTwo from "../../../assets/home/01.jpg";
import imageOne from "../../../assets/home/02.jpg";
import imageThree from "../../../assets/home/03.png";
import imageFore from "../../../assets/home/04.jpg";
import imageFive from "../../../assets/home/05.png";
import imageSix from "../../../assets/home/05.png";
import "./Banner.css";

const Banner = () => {
  const slides = [
    { src: imageOne, alt: "Fresh continental dishes" },
    { src: imageTwo, alt: "Chef specials" },
    { src: imageThree, alt: "Signature plates" },
    { src: imageFore, alt: "Seasonal menu" },
    { src: imageFive, alt: "Desserts and more" },
    { src: imageSix, alt: "Dining experience" },
  ];

  return (
    <div className="relative">
      <div className="carousel-container pt-20">
        <Carousel
          autoPlay
          infiniteLoop
          showThumbs={false}
          showStatus={false}
          interval={4500}
          transitionTime={800}
        >
          {slides.map((slide, index) => (
            <div key={index} className="carousel-item relative h-[520px] md:h-[620px]">
              <img src={slide.src} alt={slide.alt} className="w-full h-full object-cover" />
              {/* Vibrant gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-900/70 via-rose-900/40 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
            </div>
          ))}
        </Carousel>
      </div>

      {/* Hero content overlay */}
      <div className="absolute inset-0 flex items-center pointer-events-none">
        <div className="max-w-screen-2xl mx-auto w-full px-6 lg:px-16 pt-20">
          <div className="max-w-2xl pointer-events-auto">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-sm px-4 py-2 rounded-full shadow-lg">
              <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse"></span>
              Now Serving Fresh & Bright Flavors
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight drop-shadow-lg">
              Taste the
              <span className="block bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 bg-clip-text text-transparent">
                Sunshine
              </span>
              in Every Bite
            </h1>

            <p className="mt-5 text-lg md:text-xl text-white/90 leading-relaxed max-w-xl">
              Vibrant continental dishes, farm-fresh ingredients, and joyful flavors — crafted to brighten your day from 10 AM to 10 PM.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold px-8 py-4 rounded-full shadow-xl shadow-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Menu
                <span>→</span>
              </Link>
              <Link
                to="/order"
                className="inline-flex items-center gap-2 bg-white/95 text-slate-800 font-bold px-8 py-4 rounded-full shadow-xl hover:bg-white hover:-translate-y-0.5 transition-all duration-300 border-2 border-transparent hover:border-teal-300"
              >
                🛵 Order Online
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-white/90 text-sm font-semibold">
              <span className="flex items-center gap-2">
                <span className="flex text-amber-300">★★★★★</span> 4.9 Guest Rating
              </span>
              <span className="hidden sm:flex items-center gap-2">🌿 100% Fresh Ingredients</span>
              <span className="hidden md:flex items-center gap-2">⏱️ Ready in 15 min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
        <svg viewBox="0 0 1440 70" className="w-full h-[50px] md:h-[70px] block" preserveAspectRatio="none">
          <path fill="#ffffff" fillOpacity="0.95" d="M0,32 C240,70 480,0 720,32 C960,64 1200,10 1440,40 L1440,70 L0,70 Z"></path>
        </svg>
      </div>
    </div>
  );
};

export default Banner;
