
import { CheckCircle, Award, Users, Briefcase } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-widest">
              About Us
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              We Build Digital
              <span className="text-blue-600">
                {" "}Experiences
              </span>
              {" "}That Drive Growth
            </h2>

            <p className="mt-6 text-slate-600 text-lg leading-relaxed">
              We help businesses transform their ideas into powerful
              digital solutions. From modern websites and scalable
              applications to innovative user experiences, our team
              delivers technology that creates measurable results.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" size={22} />
                <span className="text-slate-700">
                  Industry-leading technology solutions
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" size={22} />
                <span className="text-slate-700">
                  Dedicated expert team members
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" size={22} />
                <span className="text-slate-700">
                  Scalable and secure architecture
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle className="text-blue-600" size={22} />
                <span className="text-slate-700">
                  24/7 customer support
                </span>
              </div>
            </div>

            <button className="mt-10 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
              Learn More
            </button>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-white shadow-2xl">

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <Award size={32} />
                  <h3 className="mt-4 text-3xl font-bold">10+</h3>
                  <p className="text-blue-100">
                    Years Experience
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <Users size={32} />
                  <h3 className="mt-4 text-3xl font-bold">500+</h3>
                  <p className="text-blue-100">
                    Happy Clients
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <Briefcase size={32} />
                  <h3 className="mt-4 text-3xl font-bold">250+</h3>
                  <p className="text-blue-100">
                    Projects Delivered
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                  <Award size={32} />
                  <h3 className="mt-4 text-3xl font-bold">99%</h3>
                  <p className="text-blue-100">
                    Client Satisfaction
                  </p>
                </div>
              </div>

            </div>

            {/* Floating Card */}
            <div className="hidden md:block absolute -bottom-8 -left-8 bg-white shadow-2xl rounded-2xl p-6 border">
              <h4 className="font-bold text-slate-900">
                Trusted Worldwide
              </h4>
              <p className="text-slate-600 mt-2">
                Helping businesses grow with innovative solutions.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;