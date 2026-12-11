import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import useMenu from "../../../Hooks/useMenu";
import OrderCategory from "../../../component/OrderCategory/OrderCategory";

const Card = () => {
  const [menu] = useMenu();
  const popularData = menu.filter((data) => data.category === "popular");

  return (
    <section className="relative max-w-screen-xl mx-auto px-4 lg:px-8 my-10">
      <SectionTitle heading="Chef Recommends" subHeading="👨‍🍳 Should Try" />
      <p className="text-center text-slate-500 max-w-xl mx-auto -mt-2 mb-4">
        Handpicked by our head chef — vibrant, fresh, and bursting with flavor in every bite.
      </p>
      <OrderCategory item={popularData} />
    </section>
  );
};

export default Card;
