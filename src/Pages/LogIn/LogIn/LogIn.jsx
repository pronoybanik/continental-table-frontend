import { useContext, useEffect, useState } from "react";
import {
  loadCaptchaEnginge,
  LoadCanvasTemplate,
  validateCaptcha,
} from "react-simple-captcha";
import { AuthContext } from "../../../Providers/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import authImage from "../../../assets/others/authentication.png";
import authSiteImage from "../../../assets/others/authentication2.png";
import SocialLogin from "../../../component/SocialLogin/SocialLogin";

const LogIn = () => {
  const [disabled, setDisabled] = useState(true);
  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    loadCaptchaEnginge(6);
  }, []);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = event.target;
    const email = formData.email.value;
    const password = formData.password.value;

    signIn(email, password)
      .then((result) => {
        const user = result.user;

        if (user?.uid) {
          formData.reset();
          Swal.fire({
            title: "User Login successfully",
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
          navigate(from, { replace: true });
        }
      })
      .catch((error) => {
        Swal.fire({
          title: "Login failed",
          text: error.message,
          icon: "error",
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
      });
  };

  const handleValueCaptcha = (event) => {
    const userCaptchaValue = event.target.value;

    if (validateCaptcha(userCaptchaValue)) {
      setDisabled(false);
      alert("Captcha Matched");
    } else {
      setDisabled(true);
      alert("Captcha Does Not Match");
    }
  };

  const inputClasses =
    "w-full rounded-2xl border-2 border-orange-100 bg-orange-50/40 p-4 pe-12 text-sm text-slate-700 placeholder:text-slate-400 shadow-sm outline-none focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all duration-300";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-white to-teal-50 pt-10 pb-16 lg:pt-16">
      {/* Decorative background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-orange-200/50 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-teal-200/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-rose-200/40 rounded-full blur-3xl"></div>
        <img
          src={authImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07]"
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Form card */}
          <div className="w-full">
            <div className="relative bg-white/90 backdrop-blur-xl rounded-[2rem] shadow-2xl shadow-orange-200/50 border border-orange-100 px-6 py-10 sm:px-10 overflow-hidden">
              {/* Gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-orange-400 via-rose-400 to-teal-400"></div>

              <div className="mx-auto max-w-lg text-center">
                <span className="inline-flex w-16 h-16 rounded-3xl bg-gradient-to-br from-orange-400 via-rose-400 to-amber-400 items-center justify-center text-3xl shadow-lg shadow-orange-300/50 rotate-3">
                  👋
                </span>
                <h1 className="mt-4 text-4xl font-extrabold bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent tracking-tight">
                  Welcome Back!
                </h1>
                <p className="mt-2 text-slate-500 font-medium">
                  Sign in to order your favorite fresh dishes
                </p>
              </div>

              <form
                onSubmit={handleFormSubmit}
                action="#"
                className="mx-auto mb-0 mt-8 max-w-md space-y-4"
              >
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>

                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      required
                      className={inputClasses}
                      placeholder="Enter email"
                    />

                    <span className="absolute inset-y-0 end-0 grid place-content-center px-4 text-orange-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="sr-only">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      type="password"
                      name="password"
                      required
                      className={inputClasses}
                      placeholder="Enter password"
                    />

                    <span className="absolute inset-y-0 end-0 grid place-content-center px-4 text-orange-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="captcha" className="block mb-2 rounded-2xl bg-teal-50 border border-teal-100 px-4 py-2 text-center text-teal-700 overflow-hidden">
                    <LoadCanvasTemplate />
                  </label>

                  <div className="relative">
                    <input
                      type="text"
                      name="captcha"
                      onBlur={handleValueCaptcha}
                      className={inputClasses}
                      placeholder="Enter the captcha above"
                    />

                    <span className="absolute inset-y-0 end-0 grid place-content-center px-4 text-teal-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                        />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-teal-600">
                    {disabled
                      ? "Please complete the captcha to enable sign in"
                      : "✓ Captcha verified — you're ready to go!"}
                  </p>
                </div>

                <button
                  disabled={disabled}
                  type="submit"
                  className={
                    disabled === true
                      ? "w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-200 px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-slate-400 cursor-not-allowed"
                      : "group w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-orange-500/40 hover:shadow-xl hover:shadow-orange-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                  }
                >
                  Sign In
                  {!disabled && <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>}
                </button>

                <div className="text-center font-semibold pt-1">
                  <p className="text-sm text-slate-500">
                    New here?
                    <Link to="/signUp" className="ml-2 font-extrabold bg-gradient-to-r from-orange-600 to-rose-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity underline decoration-orange-300 decoration-2 underline-offset-4">
                      Create a new account
                    </Link>
                  </p>
                </div>
              </form>

              <div className="flex flex-col items-center gap-3 mt-7">
                <div className="flex items-center gap-3 w-full max-w-md">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent"></span>
                  <p className="text-center font-bold text-sm text-slate-400 uppercase tracking-widest">
                    or sign in with
                  </p>
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-orange-200 to-transparent"></span>
                </div>
                <SocialLogin />
              </div>
            </div>
          </div>

          {/* Illustration side */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-300/40 via-rose-200/40 to-teal-300/40 rounded-[2.5rem] blur-2xl"></div>
            <div className="relative bg-white/70 backdrop-blur rounded-[2.5rem] border border-white shadow-2xl shadow-orange-200/40 p-8 overflow-hidden">
              <span className="absolute top-5 left-5 bg-gradient-to-r from-orange-500 to-rose-500 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-md rotate-[-2deg] z-10">
                🍽️ Fresh Daily
              </span>
              <span className="absolute bottom-5 right-5 bg-white/90 backdrop-blur text-teal-600 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-md z-10 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-pulse"></span>
                15-min Ready
              </span>
              <img
                alt="Delicious continental food illustration"
                src={authSiteImage}
                className="relative inset-0 h-[480px] w-full object-contain drop-shadow-xl"
              />
              <p className="relative text-center font-extrabold text-xl bg-gradient-to-r from-orange-600 to-teal-600 bg-clip-text text-transparent pb-2">
                Your table is waiting ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogIn;
