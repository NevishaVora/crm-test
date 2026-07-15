import { ArrowRight, TrendingUp } from "lucide-react";

export default function WelcomeCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-gradient-to-r from-blue-800 via-blue-600 to-indigo-600 p-5 sm:p-6 lg:p-8 text-white">

      <div className="relative flex flex-col justify-between gap-6 sm:gap-7 lg:gap-8 lg:flex-row lg:items-center">

        {/* Left */}
        <div className="flex-1">

          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 sm:px-4 backdrop-blur">
            <TrendingUp
              size={16}
              className="sm:h-[18px] sm:w-[18px]"
            />

            <span className="text-xs sm:text-sm font-medium">
              Your business is growing
            </span>
          </div>

          <h1 className="mt-4 sm:mt-5 lg:mt-6 text-2xl sm:text-3xl lg:text-3xl font-bold leading-tight">
            Welcome Back,
            <br />
            Admin 👋
          </h1>

          <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base text-blue-100 leading-6">
            Here's a quick overview of your CRM. Track sales,
            customers, leads and employees from one beautiful
            dashboard.
          </p>

        </div>

        {/* Right */}
        <div className="w-full sm:w-auto">
          <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg lg:rounded-xl bg-white px-4 py-3 sm:px-5 font-semibold text-sm sm:text-base text-blue-700 shadow-lg transition hover:scale-105">
            View Reports

            <ArrowRight
              size={18}
              className="sm:h-[18px] sm:w-[18px]"
            />
          </button>
        </div>

      </div>

    </div>
  );
}