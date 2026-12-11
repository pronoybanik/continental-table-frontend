import { Link } from "react-router-dom";
import Cover from "../../Pages/Shared/Cover/Cover";
import PrimaryButton from "../../Pages/Shared/PrimaryButton/PrimaryButton";
import MenuItem from "../MenuItem/MenuItem";

const MenuCategory = ({ item, bgImage, coverTitle, coverSubTitle }) => {
  return (
    <section className="mb-16">
      {coverTitle && (
        <Cover bgImage={bgImage} title={coverTitle} subTitle={coverSubTitle} />
      )}
      <div className="grid lg:grid-cols-2 my-12 gap-5 max-w-screen-xl mx-auto px-4 lg:px-8">
        {item?.map((data) => (
          <MenuItem key={data?._id} item={data} />
        ))}
      </div>

      {item?.length === 0 && (
        <p className="text-center text-slate-400 font-medium py-8">
          Fresh dishes coming right up…
        </p>
      )}

      <Link to="/order" className="flex justify-center my-8 px-4">
        {coverTitle && <PrimaryButton name={`Order ${coverTitle}`} />}
      </Link>
    </section>
  );
};

export default MenuCategory;
