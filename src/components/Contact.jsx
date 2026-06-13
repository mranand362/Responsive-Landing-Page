
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-400 font-semibold uppercase tracking-widest">
            Contact Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold">
            Let's Build Something
            <span className="text-blue-500"> Amazing Together</span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-slate-400">
            Have a project in mind? We'd love to hear from you.
            Send us a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h3 className="text-3xl font-bold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4 p-5 bg-slate-900 rounded-2xl border border-slate-800">
                <Mail className="text-blue-500" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-slate-400">
                    hello@company.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-slate-900 rounded-2xl border border-slate-800">
                <Phone className="text-blue-500" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-slate-400">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-slate-900 rounded-2xl border border-slate-800">
                <MapPin className="text-blue-500" />
                <div>
                  <h4 className="font-semibold">Location</h4>
                  <p className="text-slate-400">
                    New Delhi, India
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Project Inquiry"
                  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 focus:border-blue-500 outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-2
                  bg-gradient-to-r
                  from-blue-600
                  to-indigo-600
                  hover:from-blue-700
                  hover:to-indigo-700
                  py-4
                  rounded-xl
                  font-semibold
                  transition-all
                  duration-300
                  hover:shadow-xl
                "
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;