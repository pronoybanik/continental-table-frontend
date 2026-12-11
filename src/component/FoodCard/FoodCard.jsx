import { useContext } from "react";
import PrimaryButton from "../../Pages/Shared/PrimaryButton/PrimaryButton";
import { AuthContext } from "../../Providers/AuthProvider";
import { useLocation, useNavigate } from "react-router-dom";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import useCart from "../../Hooks/useCart";

const FoodCard = ({ item }) => {
  const { name, image, recipe, price, _id } = item;
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const axiosSecure = useAxiosSecure();
  const [, refetch] = useCart();
  
  const handleAddProduct = () => {
    if (user && user?.email) {
      const cartItem = {
        menuId: _id,
        email: user.email,
        name,
        image,
        price,
      };

      axiosSecure.post("/carts", cartItem).then((res) => {
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `${name} Your Food Was Add The Cart`,
            showConfirmButton: false,
            timer: 2000,
          });
          refetch();
        }
      });
    } else {
      Swal.fire({
        title: "You are not login",
        text: "Please login ",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, Log in",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login", { state: { from: location } });
        }
      });
    }
  };

  return (
    <div className="group relative bg-white rounded-3xl shadow-lg shadow-orange-100/60 hover:shadow-2xl hover:shadow-orange-200/70 transition-all duration-500 overflow-hidden hover:-translate-y-2 border border-orange-50">
      {/* Image with gradient overlay on hover */}
      <figure className="relative overflow-hidden h-56">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        {/* Price badge */}
        <p className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-rose-500 text-white px-4 py-1.5 text-sm font-extrabold rounded-full shadow-lg shadow-orange-500/40 group-hover:scale-110 transition-transform duration-300">
          ${price}
        </p>
        {/* Fresh badge */}
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-teal-600 px-3 py-1 text-xs font-bold rounded-full shadow-md flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></span>
          Fresh
        </span>
      </figure>

      <div className="p-6 text-center">
        <h2 className="text-2xl font-extrabold text-slate-800 group-hover:text-orange-600 transition-colors duration-300">{name}</h2>
        <p className="text-slate-500 mt-2 leading-relaxed line-clamp-2">{recipe}</p>
        <div onClick={handleAddProduct} className="mt-5 flex justify-center">
          <PrimaryButton name="Add to Cart" />
        </div>
      </div>

      {/* Bottom gradient accent */}
      <div className="h-1 bg-gradient-to-r from-orange-400 via-rose-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default FoodCard;
