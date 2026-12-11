const SectionTitle = ({ heading, subHeading, dark = false }) => {
  return (
    <div className="max-w-2xl mx-auto text-center mt-16 mb-4 px-4">
      <span
        className={
          dark
            ? "inline-block bg-white/15 backdrop-blur-md text-amber-200 font-semibold text-sm px-4 py-1.5 rounded-full border border-white/25"
            : "inline-block bg-gradient-to-r from-orange-100 to-amber-100 text-orange-600 font-semibold text-sm px-4 py-1.5 rounded-full border border-orange-200"
        }
      >
        {subHeading}
      </span>
      <h1
        className={
          dark
            ? "text-white text-4xl md:text-5xl font-extrabold mt-4 capitalize tracking-tight drop-shadow-lg"
            : "text-slate-800 text-4xl md:text-5xl font-extrabold mt-4 capitalize tracking-tight"
        }
      >
        {heading}
      </h1>
      <div className="flex items-center justify-center gap-2 mt-4">
        <span className="h-1 w-12 rounded-full bg-gradient-to-r from-orange-400 to-rose-400"></span>
        <span className="h-2.5 w-2.5 rounded-full bg-orange-500 rotate-45"></span>
        <span className="h-1 w-12 rounded-full bg-gradient-to-r from-rose-400 to-orange-400"></span>
      </div>
    </div>
  );
};

export default SectionTitle;
