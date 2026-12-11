
const PrimaryButton = ({ name }) => {
  return (
    <div>
      <button className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold px-8 py-3.5 rounded-full uppercase text-sm tracking-wide shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-in-out overflow-hidden">
        <span className="absolute inset-0 bg-gradient-to-r from-rose-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
        <span className="relative z-10">{name}</span>
        <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300">→</span>
      </button>
    </div>
  );
};

export default PrimaryButton;
