import FoodCard from "../FoodCard/FoodCard";

const OrderCategory = ({ item }) => {
  return (
    <div className="max-w-screen-xl mx-auto px-4 lg:px-8">
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 my-12 gap-7 justify-items-center">
        {item?.map((data) => (
          <FoodCard key={data?._id} item={data} />
        ))}
      </div>

      {item?.length === 0 && (
        <p className="text-center text-slate-400 font-medium py-12">
          No dishes here yet — check back soon for something delicious!
        </p>
      )}
    </div>
  );
};

export default OrderCategory;
