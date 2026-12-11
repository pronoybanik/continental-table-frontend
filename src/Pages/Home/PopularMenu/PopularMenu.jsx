import SectionTitle from "../../../component/SectionTitle/SectionTitle";
import MenuItem from "../../../component/MenuItem/MenuItem";
import useMenu from "../../../Hooks/useMenu";

const PopularMenu = () => {
  const [menu] = useMenu();
  const popularData = menu.filter((data) => data.category === "popular");

  return (
    <section className="relative max-w-screen-xl mx-auto mt-24 mb-20 px-4 lg:px-8">
      {/* Decorative background */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 -right-20 w-64 h-64 bg-teal-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative">
        <SectionTitle heading="From Our Menu" subHeading="⭐ Popular Items" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 my-10">
          {popularData?.map((item) => (
            <MenuItem key={item._id} item={item} />
          ))}
        </div>

        {popularData.length === 0 && (
          <p className="text-center text-slate-400 font-medium py-10">
            Loading fresh favorites…
          </p>
        )}
      </div>
    </section>
  );
};

export default PopularMenu;
