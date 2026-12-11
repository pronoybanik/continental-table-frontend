import Cover from "../../Shared/Cover/Cover";
import orderImage from "../../../assets/shop/banner2.jpg";
import { Helmet } from "react-helmet-async";
import useMenu from "../../../Hooks/useMenu";
import { useState } from "react";
import OrderCategory from "../../../component/OrderCategory/OrderCategory";
import SectionTitle from "../../../component/SectionTitle/SectionTitle";

const categories = [
  { id: "salad", label: "Salad", emoji: "🥗" },
  { id: "desserts", label: "Desserts", emoji: "🍰" },
  { id: "pizza", label: "Pizza", emoji: "🍕" },
  { id: "soups", label: "Soups", emoji: "🍲" },
  { id: "drinks", label: "Drinks", emoji: "🥤" },
];

const Order = () => {
  const [menu] = useMenu();
  const [orderValue, setOrderValue] = useState("pizza");
  const dessertData = menu.filter((data) => data.category === "dessert");
  const saladData = menu.filter((data) => data.category === "salad");
  const pizzaData = menu.filter((data) => data.category === "pizza");
  const soupsData = menu.filter((data) => data.category === "soup");
  const drinksData = menu.filter((data) => data.category === "drinks");

  let foodData;

  if (orderValue === "salad") {
    foodData = <OrderCategory item={saladData} />;
  } else if (orderValue === "desserts") {
    foodData = <OrderCategory item={dessertData} />;
  } else if (orderValue === "pizza") {
    foodData = <OrderCategory item={pizzaData} />;
  } else if (orderValue === "soups") {
    foodData = <OrderCategory item={soupsData} />;
  } else if (orderValue === "drinks") {
    foodData = <OrderCategory item={drinksData} />;
  }

  const activeCategory = categories.find((c) => c.id === orderValue);

  return (
    <section className="bg-gradient-to-b from-amber-50/60 via-white to-teal-50/40 min-h-screen">
      <Helmet>
        <title>Continental Table | Order Food</title>
      </Helmet>

      <Cover
        bgImage={orderImage}
        title="Our Shop"
        subTitle="Would you like to try any dish?"
      />

      <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
        <SectionTitle heading="Order Food" subHeading="🛵 Fresh & Fast Delivery" />
        <p className="text-center text-slate-500 max-w-xl mx-auto -mt-1">
          Pick a craving below — everything is made fresh and ready in about 15 minutes.
        </p>
      </div>

      {/* Vibrant pill tabs */}
      <div className="max-w-screen-md mx-auto px-4 mt-10">
        <div className="flex flex-wrap justify-center gap-2.5 bg-white/80 backdrop-blur border border-orange-100 shadow-lg shadow-orange-100/60 rounded-full p-2.5">
          {categories.map((cat) => {
            const isActive = orderValue === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setOrderValue(cat.id)}
                className={
                  isActive
                    ? "inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-extrabold px-5 py-2.5 rounded-full shadow-lg shadow-orange-500/40 scale-105 transition-all duration-300"
                    : "inline-flex items-center gap-2 text-slate-600 hover:text-orange-600 hover:bg-orange-50 font-bold px-5 py-2.5 rounded-full transition-all duration-300"
                }
              >
                <span className={isActive ? "scale-110" : ""}>{cat.emoji}</span>
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active category hint */}
        <p key={orderValue} className="text-center mt-5 text-sm font-bold text-teal-600 animate-pulse">
          {activeCategory?.emoji} Showing fresh {activeCategory?.label.toLowerCase()} — ready to order!
        </p>
      </div>

      <div key={orderValue} className="animate-[fadeIn_.4s_ease-out]">
        {foodData}
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </section>
  );
};

export default Order;
