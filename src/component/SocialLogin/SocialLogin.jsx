import { useContext } from "react";
import { AuthContext } from "../../Providers/AuthProvider";
import { CiFacebook } from "react-icons/ci";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const SocialLogin = () => {
  const { googleSignIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const handleGoogleSing = () => {
    googleSignIn().then(() => navigate("/"));
  };

  const socialButtonClasses =
    "w-12 h-12 rounded-full bg-white border-2 border-orange-100 text-orange-500 flex items-center justify-center shadow-md shadow-orange-100/60 hover:border-transparent hover:bg-gradient-to-br hover:from-orange-400 hover:via-rose-400 hover:to-teal-400 hover:text-white hover:shadow-lg hover:shadow-orange-200 hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer";

  return (
    <div>
      <div className="flex gap-4 mt-1">
        <button type="button" aria-label="Sign in with Facebook" className={socialButtonClasses}>
          <CiFacebook style={{ fontSize: "24px" }} />
        </button>
        <button type="button" aria-label="Sign in with Google" onClick={handleGoogleSing} className={socialButtonClasses}>
          <FaGoogle style={{ fontSize: "20px" }} />
        </button>
        <button type="button" aria-label="Sign in with GitHub" className={socialButtonClasses}>
          <FaGithub style={{ fontSize: "20px" }} />
        </button>
      </div>
    </div>
  );
};

export default SocialLogin;
