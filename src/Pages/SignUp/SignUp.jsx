import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Providers/AuthProvider";
import Swal from "sweetalert2";
import useAxiosPublic from "../../Hooks/useAxiosPublic";
import authImage from "../../assets/others/authentication.png";
import authSiteImage from "../../assets/others/authentication2.png";
import SocialLogin from "../../component/SocialLogin/SocialLogin";

const SignUp = () => {
  const { createUser, updateUserProfile, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  const handleRegister = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const photoUrl = form.photoUrl.value;
    const email = form.email.value;
    const password = form.password.value;

    createUser(email, password).then((result) => {
      const user = result.user;
      if (user?.uid) {
        updateUserProfile(name, photoUrl)
          .then(() => {
            const userInfo = {
              name,
              email,
            };

            axiosPublic.post("/users", userInfo).then((res) => {
              if (res.data.insertedId) {
                form.reset();

                Swal.fire({
                  title: "User create successfully.",
                  showClass: {
                    popup: `
                        animate__animated
                        animate__fadeInUp
                        animate__faster
                      `,
                  },
                  hideClass: {
                    popup: `
                        animate__animated
                        animate__fadeOutDown
                        animate__faster
                      `,
                  },
                });

                logOut().then(() => {
                  navigate("/login");
                });
              }
            });
          })
          .catch((error) => console.log(error));
      }
    });
  };

  const inputClasses =
    "mt-1.5 w-full rounded-2xl border-2 border-orange-100 bg-orange-50/40 px-4 py-3.5 text-sm text-slate-700 placeholder:text-slate-400 shadow-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all duration-300";

  const labelClasses = "block text-sm font-extrabold text-slate-700";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-teal-50 pt-10 pb-16 lg:pt-16">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-teal-200/50 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-24 w-80 h-80 bg-orange-200/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-rose-200/40 rounded-full blur-3xl"></div>
        <img
          src={authImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07]"
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Illustration side */}
          <div className="relative hidden lg:block order-1">
            <div className="absolute -inset-4 bg-gradient-to-br from-teal-300/40 via-amber-200/40 to-orange-300/40 rounded-[2.5rem] blur-2xl"></div>
            <div className="relative bg-white/70 backdrop-blur rounded-[2.5rem] border border-white shadow-2xl shadow-teal-200/40 p-8 overflow-hidden">
              <span className="absolute top-5 right-5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-md rotate-2 z-10">
                🎉 Join the Table
              </span>
              <span className="absolute bottom-5 left-5 bg-white/90 backdrop-blur text-orange-600 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-md z-10 flex items-center gap-1.5">
                <span>⭐</span> 4.9 Guest Rating
              </span>
              <img
                alt="Delicious continental food illustration"
                src={authSiteImage}
                className="relative inset-0 h-[480px] w-full object-contain drop-shadow-xl"
              />
              <p className="relative text-center font-extrabold text-xl bg-gradient-to-r from-teal-600 to-orange-600 bg-clip-text text-transparent pb-2">
                Fresh flavors are just a sign-up away ✨
              </p>
            </div>
          </div>

          {/* Form card */}
          <div className="w-full order-2">
            <div className="relative bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-orange-200/50 border border-orange-100 px-6 py-10 sm:px-10 overflow-hidden">
              {/* Gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-teal-400 via-orange-400 to-rose-400"></div>

              <div className="mx-auto max-w-lg text-center">
                <span className="inline-flex w-16 h-16 rounded-3xl bg-gradient-to-br from-teal-400 via-orange-400 to-rose-400 items-center justify-center text-3xl shadow-lg shadow-orange-300/50 -rotate-3">
                  🎉
                </span>
                <h1 className="mt-4 text-4xl font-extrabold bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent tracking-tight">
                  Join Us!
                </h1>
                <p className="mt-2 text-slate-500 font-medium">
                  Create your account and start tasting the sunshine
                </p>
              </div>

              <form
                onSubmit={handleRegister}
                action="#"
                className="mx-auto mt-8 max-w-md space-y-4"
              >
                <div>
                  <label htmlFor="Name" className={labelClasses}>
                    👤 Name
                  </label>
                  <input
                    type="text"
                    id="Name"
                    name="name"
                    required
                    placeholder="Your full name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="photoUrl" className={labelClasses}>
                    🖼️ Photo URL
                  </label>
                  <input
                    type="url"
                    id="photoUrl"
                    name="photoUrl"
                    required
                    placeholder="https://example.com/photo.jpg"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="Email" className={labelClasses}>
                    ✉️ Email
                  </label>
                  <input
                    type="email"
                    id="Email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="Password" className={labelClasses}>
                    🔒 Password
                  </label>
                  <input
                    type="password"
                    id="Password"
                    name="password"
                    required
                    maxLength="10"
                    minLength="4"
                    placeholder="4–10 characters"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="MarketingAccept" className="flex gap-3 items-start cursor-pointer group">
                    <input
                      type="checkbox"
                      id="MarketingAccept"
                      name="marketing_accept"
                      className="mt-0.5 size-5 rounded-md accent-orange-500 cursor-pointer"
                    />
                    <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors">
                      I want to receive emails about events, product updates and
                      company announcements.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-orange-500/40 hover:shadow-xl hover:shadow-orange-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  Create Account
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </button>
              </form>

              <div className="text-center mt-6 font-semibold">
                <p className="text-sm text-slate-500">
                  Already registered?
                  <Link to="/login" className="ml-2 font-extrabold bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity underline decoration-teal-300 decoration-2 underline-offset-4">
                    Go to log in
                  </Link>
                </p>
              </div>

              <div className="flex flex-col items-center gap-3 mt-7">
                <div className="flex items-center gap-3 w-full max-w-md">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent"></span>
                  <p className="text-center font-bold text-sm text-slate-400 uppercase tracking-widest">
                    or sign up with
                  </p>
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent"></span>
                </div>
                <SocialLogin />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignUp;
