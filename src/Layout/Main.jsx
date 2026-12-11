import { Outlet, useLocation } from "react-router-dom";
import Footer from "../Pages/Shared/Footer/Footer";
import NavBar from "../Pages/Shared/NavBar/NavBar";
import arrowIcon from "../assets/home/icons8-arrow-100.png";

const Main = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const location = useLocation();

  const removeNavBarAndFooter =
    location.pathname.includes("/login") ||
    location.pathname.includes("/signUp");

  return (
    <div>
      {removeNavBarAndFooter || <NavBar />}
      <Outlet />
      {removeNavBarAndFooter || <Footer />}
      <div>
        <button
          className="fixed right-5 bottom-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-rose-500 p-2.5 text-white shadow-xl shadow-orange-500/40 ring-2 ring-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/50 focus:outline-none focus:ring-4 focus:ring-orange-200 active:translate-y-0"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <span className="sr-only">Scroll to top</span>
          <img className="w-7 h-7 brightness-0 invert" src={arrowIcon} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Main;
