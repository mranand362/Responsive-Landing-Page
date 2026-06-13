
import {
  Globe,
  Code2,
  Smartphone,
  Database,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: <Globe size={32} />,
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies.",
  },
  {
    icon: <Code2 size={32} />,
    title: "Frontend Development",
    description:
      "Beautiful, responsive and interactive user interfaces for better experiences.",
  },
  {
    icon: <Smartphone size={32} />,
    title: "Mobile Responsive",
    description:
      "Optimized applications that work seamlessly across all devices.",
  },
  {
    icon: <Database size={32} />,
    title: "Backend Solutions",
    description:
      "Scalable APIs, databases, and server-side architectures.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Cyber Security",
    description:
      "Secure systems with authentication, authorization and protection.",
  },
  {
    icon: <BarChart3 size={32} />,
    title: "Digital Growth",
    description:
      "Data-driven strategies to improve performance and business growth.",
  },
];

const Service = () => {
  return (
    <section
      id="services"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Our Services
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Solutions Designed For
            <span className="text-blue-600"> Your Success</span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-slate-600">
            We provide cutting-edge digital solutions that help
            businesses innovate, grow, and stay ahead in today's
            competitive market.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                bg-white
                p-8
                rounded-3xl
                border border-slate-200
                hover:border-blue-200
                hover:shadow-2xl
                transition-all duration-300
                group
                hover:-translate-y-2
              "
            >
              {/* Icon */}
              <div
                className="
                  w-16 h-16
                  rounded-2xl
                  bg-blue-50
                  text-blue-600
                  flex items-center justify-center
                  group-hover:bg-gradient-to-r
                  group-hover:from-blue-600
                  group-hover:to-indigo-600
                  group-hover:text-white
                  transition-all duration-300
                "
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-slate-600 leading-relaxed">
                {service.description}
              </p>

              {/* Link */}
              <button
                className="
                  mt-6
                  text-blue-600
                  font-semibold
                  flex items-center gap-2
                  group-hover:gap-3
                  transition-all
                "
              >
                Learn More →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Service;