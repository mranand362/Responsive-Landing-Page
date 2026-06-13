
import {
  Code2,
  Smartphone,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: <Code2 size={32} />,
    title: "Web Development",
    description:
      "Modern, scalable and responsive web applications built with latest technologies.",
  },
  {
    icon: <Smartphone size={32} />,
    title: "Mobile Friendly",
    description:
      "Fully responsive experiences optimized for all devices and screen sizes.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Secure Solutions",
    description:
      "Enterprise-grade security and best practices for your business.",
  },
  {
    icon: <Rocket size={32} />,
    title: "High Performance",
    description:
      "Fast loading, SEO optimized and performance-focused applications.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-wider">
            Features
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Everything You Need To
            <span className="text-blue-600">
              {" "}Grow Faster
            </span>
          </h2>

          <p className="mt-6 text-slate-600 max-w-2xl mx-auto">
            Powerful tools and services designed to help
            businesses scale efficiently and deliver
            exceptional digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                p-8 rounded-3xl
                border border-slate-200
                hover:border-blue-200
                hover:shadow-2xl
                transition-all duration-300
                group
              "
            >
              <div
                className="
                  w-16 h-16 rounded-2xl
                  bg-blue-50
                  flex items-center justify-center
                  text-blue-600
                  group-hover:bg-blue-600
                  group-hover:text-white
                  transition-all duration-300
                "
              >
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-4 text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;