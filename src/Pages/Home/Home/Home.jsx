import { Helmet } from "react-helmet-async";
import Banner from "../Banner/Banner";
import Category from "../Category/Category";
import ContinentalInfo from "../ContinentalInfo/ContinentalInfo";
import Featured from "../Featured/Featured";
import PopularMenu from "../PopularMenu/PopularMenu";
import Testimonials from "../Testimonials/Testimonials";
import Card from "../Card/Card";

const Home = () => {
  return (
    <div className="bg-gradient-to-b from-amber-50/60 via-white to-teal-50/40 min-h-screen overflow-x-hidden">
      <Helmet>
        <title>Continental Table | Home</title>
      </Helmet>

      {/* Decorative background blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl"></div>
      </div>

      <Banner />
      <Category />
      <ContinentalInfo />
      <PopularMenu />
      <Card />
      <Featured />
      <Testimonials />
    </div>
  );
};

export default Home;
