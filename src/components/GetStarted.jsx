import { ArrowRight, CheckCircle } from "lucide-react";

const GetStarted = () => {
  return (
    <section
      id="get-started"
      className="py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-medium">
                🚀 Start Today
              </span>

              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                Ready To Grow Your
                <span className="text-blue-600"> Business?</span>
              </h2>

              <p className="mt-6 text-slate-600 text-lg">
                Join thousands of businesses using our platform to
                improve productivity, increase revenue, and deliver
                better customer experiences.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "No credit card required",
                  "Free 14-day trial",
                  "24/7 customer support",
                  "Cancel anytime",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle
                      size={20}
                      className="text-green-500"
                    />
                    <span className="text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900">
                Get Started Free
              </h3>

              <p className="mt-2 text-slate-600">
                Create your account in less than a minute.
              </p>

              <form className="mt-8 space-y-5">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 outline-none"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 outline-none"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 outline-none"
                />

                <button
                  type="submit"
                  className="
                    w-full
                    flex items-center justify-center gap-2
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-600
                    text-white
                    py-4
                    rounded-xl
                    font-semibold
                    hover:shadow-xl
                    transition-all duration-300
                  "
                >
                  Create Account
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;