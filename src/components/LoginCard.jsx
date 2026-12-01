export default function LoginCard() {
  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="w-full bg-white rounded-xl border border-slate-100/90 shadow-[0_10px_35px_rgba(15,23,42,0.03)] px-3.5 py-6 sm:px-10 sm:py-11">
        <div className="text-center mb-5 sm:mb-7">
          <h2 className="text-[18px] sm:text-[22px] font-semibold text-slate-900 tracking-[-0.01em]">
            Log In
          </h2>
          <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-[11.5px] text-slate-400">
            Enter your credentials to access your account
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-[10.5px] sm:text-[11.5px] font-medium text-slate-700 mb-1 sm:mb-1.5"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email address"
              className="w-full h-[38px] sm:h-[42px] rounded-[6px] border border-[#4c3ba6] bg-white px-2.5 sm:px-3.5 text-[11px] sm:text-[12.5px] text-slate-800 placeholder:text-slate-300 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[10.5px] sm:text-[11.5px] font-medium text-slate-700 mb-1 sm:mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type="password"
                placeholder="Enter password"
                className="w-full h-[38px] sm:h-[42px] rounded-[6px] border border-slate-200/80 bg-[#f9f9fc] px-2.5 pr-8 sm:px-3.5 sm:pr-10 text-[11px] sm:text-[12.5px] text-slate-800 placeholder:text-slate-300 focus:bg-white focus:border-[#4c3ba6] focus:outline-none"
              />
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2 sm:pr-3 text-slate-400">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" x2="22" y1="2" y2="22" />
                </svg>
              </span>
            </div>
            <div className="mt-1.5 sm:mt-2 text-right">
              <a
                href="#forgot-password"
                className="text-[10px] sm:text-[11px] font-medium text-[#4c3ba6] hover:underline"
              >
                Forgot Password?
              </a>
            </div>
          </div>

          <button
            type="button"
            className="mt-1 w-full h-[38px] sm:h-[42px] rounded-[6px] bg-[#4c3ba6] hover:bg-[#3f308c] text-white text-[11px] sm:text-[12.5px] font-medium transition"
          >
            Login
          </button>
        </div>
      </div>

      <div className="mt-4 sm:mt-6 rounded-full bg-white border border-slate-100/90 shadow-[0_4px_16px_rgba(15,23,42,0.025)] px-4 py-2 sm:px-7 sm:py-3 text-[10px] sm:text-[11.5px] text-slate-400 text-center">
        Don&apos;t have an account?{" "}
        <a
          href="#signup"
          className="font-semibold text-[#4c3ba6] hover:underline"
        >
          Sign up
        </a>
      </div>
    </div>
  );
}