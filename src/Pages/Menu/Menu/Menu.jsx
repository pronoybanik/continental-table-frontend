import { Helmet } from "react-helmet-async";
import menuImage from "../../../assets/menu/banner3.jpg";
import dessertImage from "../../../assets/menu/dessert-bg.jpeg";
import saladImage from "../../../assets/menu/salad-bg.jpg";
import pizzaImage from "../../../assets/menu/pizza-bg.jpg";
import soupsImage from "../../../assets/menu/soup-bg.jpg";
import useMenu from "../../../Hooks/useMenu";
import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import MenuCategory from "../../../component/MenuCategory/MenuCategory";
import Cover from "../../Shared/Cover/Cover";

const Menu = () => {
  const [menu] = useMenu();
  const offeredData = menu.filter((data) => data.category === "offered");
  const dessertData = menu.filter((data) => data.category === "dessert");
  const saladData = menu.filter((data) => data.category === "salad");
  const pizzaData = menu.filter((data) => data.category === "pizza");
  const soupsData = menu.filter((data) => data.category === "soup");

  return (
    <section className="bg-gradient-to-b from-amber-50/60 via-white to-teal-50/40 min-h-screen">
      <Helmet>
        <title>Continental Table | Menu</title>
      </Helmet>

      {/* Hero + Today's Offer */}
      <div className="relative">
        <Cover
          bgImage={menuImage}
          title="Our Menu"
          subTitle="Would you like to try a dish?"
        />
        <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
          <SectionTitle heading="Today's Offer" subHeading="🔥 Don't Miss" />
          <p className="text-center text-slate-500 max-w-xl mx-auto -mt-1 mb-2">
            Limited-time specials made fresh this morning — bright flavors at happy prices.
          </p>
        </div>
        <MenuCategory item={offeredData} bgImage={menuImage} />
      </div>

      {/* Dessert section */}
      <div>
        <MenuCategory
          item={dessertData}
          bgImage={dessertImage}
          coverTitle="dessert"
          coverSubTitle="Sweet endings, made fresh daily"
        />
      </div>

      {/* Salad section */}
      <div>
        <MenuCategory
          item={saladData}
          bgImage={saladImage}
          coverTitle="salad"
          coverSubTitle="Crisp, crunchy & full of color"
        />
      </div>

      {/* Pizza section */}
      <div>
        <MenuCategory
          item={pizzaData}
          bgImage={pizzaImage}
          coverTitle="pizza"
          coverSubTitle="Wood-fired, bubbly & bursting with flavor"
        />
      </div>

      {/* Soups section */}
      <div>
        <MenuCategory
          item={soupsData}
          bgImage={soupsImage}
          coverTitle="soups"
          coverSubTitle="Warm bowls of comfort"
        />
      </div>
    </section>
  );
};

export default Menu;
