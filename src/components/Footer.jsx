import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-6">

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}
          <div>
            <h2 className="text-3xl font-bold">
              Apex<span className="text-blue-500">.</span>
            </h2>

            <p className="mt-5 text-slate-400 max-w-md">
              We build modern digital solutions that help businesses
              grow and scale faster.
            </p>

            <div className="mt-8">
              <h3 className="font-semibold text-lg mb-4">
                Quick Links
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {["Home", "About", "Services", "Pricing", "Contact"].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="text-slate-400 hover:text-blue-500"
                    >
                      {item}
                    </a>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <h3 className="font-semibold text-lg mb-4">
              Newsletter
            </h3>

            <p className="text-slate-400 mb-5">
              Subscribe to receive updates and news.
            </p>

            <form className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 py-3 rounded-xl font-semibold"
              >
                Subscribe
                <ArrowUpRight size={18} />
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Apex Digital. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;