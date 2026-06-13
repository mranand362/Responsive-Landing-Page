
import { ArrowRight, PlayCircle } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="text-center lg:text-left">
            
          
            <h1 className="mt-8 text-5xl md:text-6xl xl:text-7xl font-bold leading-tight text-white">
              Build Amazing
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Digital Experiences
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0">
              Transform your business with cutting-edge technology,
              innovative design, and scalable digital solutions built
              for the future.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition duration-300 shadow-lg hover:shadow-blue-500/25">
                Get Started
                <ArrowRight size={20} />
              </button>

              <button className="flex items-center justify-center gap-2 px-8 py-4 border border-slate-600 text-white rounded-xl hover:bg-white/10 transition duration-300">
                <PlayCircle size={20} />
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div>
                <h3 className="text-3xl font-bold text-white">10K+</h3>
                <p className="text-slate-400">Customers</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">99%</h3>
                <p className="text-slate-400">Success Rate</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">24/7</h3>
                <p className="text-slate-400">Support</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
              
              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000"
                alt="Dashboard Preview"
                className="rounded-2xl w-full object-cover"
              />

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-900/60 rounded-xl p-4">
                  <h4 className="text-white font-semibold">Growth</h4>
                  <p className="text-green-400 text-2xl font-bold">
                    +124%
                  </p>
                </div>

                <div className="bg-slate-900/60 rounded-xl p-4">
                  <h4 className="text-white font-semibold">Revenue</h4>
                  <p className="text-blue-400 text-2xl font-bold">
                    $48K
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;