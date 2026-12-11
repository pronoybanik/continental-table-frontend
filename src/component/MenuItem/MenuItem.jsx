const MenuItem = ({ item }) => {
  const { name, image, recipe, price } = item;

  return (
    <div className="group flex items-start gap-5 p-4 rounded-3xl bg-gradient-to-br from-orange-50/80 via-white to-teal-50/60 border border-orange-100/70 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/80 transition-all duration-300 hover:-translate-y-1">
      {/* Image with playful blob shape */}
      <div className="relative shrink-0">
        <img
          style={{ borderRadius: "0 200px 200px 200px" }}
          className="w-24 h-24 object-cover shadow-md shadow-orange-200/60 group-hover:scale-105 transition-transform duration-300"
          src={image}
          alt={name}
        />
        <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-emerald-400 flex items-center justify-center text-white text-xs shadow-md">
          ✓
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="text-xl font-extrabold text-slate-800 group-hover:text-orange-600 transition-colors duration-300 truncate">
            {name}
          </h1>
          <span className="hidden sm:block flex-1 border-b-2 border-dotted border-orange-300/70 mx-2"></span>
          <p className="text-orange-600 font-extrabold text-xl whitespace-nowrap bg-orange-100 px-3 py-1 rounded-full group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-rose-500 group-hover:text-white transition-all duration-300">
            ${price}
          </p>
        </div>
        <p className="text-sm text-slate-500 mt-1.5 leading-relaxed line-clamp-2">{recipe}</p>
      </div>
    </div>
  );
};

export default MenuItem;
