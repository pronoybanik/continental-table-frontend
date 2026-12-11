import { useEffect, useState } from "react";
import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

const Testimonials = () => {
  const [review, setReview] = useState([]);
  useEffect(() => {
    fetch("https://continental-table-server.vercel.app/reviews")
      .then((res) => res.json())
      .then((data) => setReview(data));
  }, []);

  return (
    <section className="relative max-w-screen-xl mx-auto px-4 lg:px-8 my-20">
      {/* Decorative background blobs */}
      <div className="absolute top-10 left-1/4 w-64 h-64 bg-rose-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative">
        <SectionTitle heading="Testimonials" subHeading="💬 What Our Clients Say" />

        <div className="my-12 max-w-4xl mx-auto">
          <Swiper
            navigation={true}
            modules={[Navigation]}
            className="mySwiper !pb-10"
          >
            {review.map((reviewItem) => (
              <SwiperSlide key={reviewItem?._id}>
                <div className="mx-4 md:mx-16 flex items-center flex-col bg-white rounded-[2rem] shadow-xl shadow-orange-100/70 border border-orange-50 px-6 md:px-12 py-10 text-center hover:shadow-2xl hover:shadow-orange-200/60 transition-all duration-500 hover:-translate-y-1">
                  {/* Quote mark */}
                  <span className="w-14 h-14 -mt-16 mb-4 rounded-2xl bg-gradient-to-br from-orange-400 to-rose-500 text-white flex items-center justify-center text-3xl font-serif shadow-lg shadow-orange-300/50 rotate-3">
                    &ldquo;
                  </span>

                  <Rating
                    style={{ maxWidth: 180 }}
                    value={reviewItem?.rating}
                    readOnly
                  />
                  <p className="py-4 text-slate-600 text-lg leading-relaxed italic">
                    &ldquo;{reviewItem?.details}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-teal-200">
                      {reviewItem?.name?.charAt(0)?.toUpperCase()}
                    </span>
                    <h1 className="text-2xl font-extrabold bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent uppercase tracking-wide">
                      {reviewItem?.name}
                    </h1>
                  </div>
                  <p className="text-sm text-teal-600 font-bold mt-2 flex items-center gap-1.5">
                    <span>✓</span> Verified Guest
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {review.length === 0 && (
          <p className="text-center text-slate-400 font-medium pb-10">
            Gathering happy guest stories…
          </p>
        )}
      </div>
    </section>
  );
};

export default Testimonials;
