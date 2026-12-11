import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import slider1 from "../../../assets/home/slide1.jpg";
import slider2 from "../../../assets/home/slide2.jpg";
import slider3 from "../../../assets/home/slide3.jpg";
import slider4 from "../../../assets/home/slide4.jpg";
import slider5 from "../../../assets/home/slide5.jpg";
import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import "./Category.css";

const categories = [
  { img: slider1, label: "Salads", emoji: "🥗", gradient: "from-emerald-500 to-teal-500", bg: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { img: slider2, label: "Pizzas", emoji: "🍕", gradient: "from-orange-500 to-rose-500", bg: "bg-orange-50 text-orange-700 border-orange-100" },
  { img: slider3, label: "Soups", emoji: "🍲", gradient: "from-amber-500 to-orange-500", bg: "bg-amber-50 text-amber-700 border-amber-100" },
  { img: slider4, label: "Desserts", emoji: "🍰", gradient: "from-rose-500 to-pink-500", bg: "bg-rose-50 text-rose-700 border-rose-100" },
  { img: slider5, label: "Fresh Bowls", emoji: "🥙", gradient: "from-teal-500 to-cyan-500", bg: "bg-teal-50 text-teal-700 border-teal-100" },
];

const Category = () => {
  return (
    <div className="max-w-screen-xl mx-auto my-24 px-4 lg:px-8">
      <SectionTitle
        subHeading="Open Daily • 10:00 AM – 10:00 PM"
        heading="Order Online"
      />

      <div className="relative mt-10">
        {/* Decorative blobs behind slider */}
        <div className="absolute -top-6 left-10 w-32 h-32 bg-orange-200/50 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-6 right-10 w-32 h-32 bg-teal-200/50 rounded-full blur-2xl pointer-events-none"></div>

        <Swiper
          spaceBetween={24}
          slidesPerView={1.15}
          breakpoints={{
            480: { slidesPerView: 2.15 },
            768: { slidesPerView: 3.15 },
            1024: { slidesPerView: 4 },
          }}
          onSlideChange={() => {}}
          onSwiper={() => {}}
          className="my-8 !pb-4 relative"
        >
          {categories.map((cat) => (
            <SwiperSlide key={cat.label}>
              <div className="group relative rounded-[2rem] overflow-hidden shadow-lg shadow-orange-100/60 hover:shadow-2xl hover:shadow-orange-200/70 transition-all duration-500 hover:-translate-y-2 bg-white border border-orange-50">
                <div className="overlay-container relative h-64 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-500 mix-blend-multiply`}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                  {/* Emoji badge */}
                  <span className="absolute top-4 left-4 w-11 h-11 rounded-2xl bg-white/95 backdrop-blur flex items-center justify-center text-xl shadow-lg group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                    {cat.emoji}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-2xl font-extrabold text-white uppercase tracking-wide drop-shadow-md">
                      {cat.label}
                    </p>
                    <p className="text-white/85 text-sm font-medium mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Explore dishes <span>→</span>
                    </p>
                  </div>
                </div>

                <div className={`px-5 py-3 text-center text-sm font-bold border-t ${cat.bg}`}>
                  Freshly Made Daily
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Category;
