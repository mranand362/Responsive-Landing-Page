

import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$19",
    description: "Perfect for individuals and startups.",
    features: [
      "5 Projects",
      "Basic Analytics",
      "24/7 Support",
      "Mobile Responsive",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "$49",
    description: "Best choice for growing businesses.",
    features: [
      "Unlimited Projects",
      "Advanced Analytics",
      "Priority Support",
      "Custom Integrations",
      "Team Collaboration",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    description: "Advanced solutions for large organizations.",
    features: [
      "Everything in Professional",
      "Dedicated Manager",
      "Enterprise Security",
      "Custom Development",
      "API Access",
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            Pricing Plans
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-slate-900">
            Flexible Plans For
            <span className="text-blue-600"> Every Business</span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-slate-600">
            Choose a plan that fits your business needs.
            Upgrade anytime as your company grows.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`
                relative bg-white rounded-3xl p-8 border
                transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl
                ${
                  plan.popular
                    ? "border-blue-600 shadow-xl scale-105"
                    : "border-slate-200"
                }
              `}
            >
              {plan.popular && (
                <span className="absolute top-5 right-5 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-bold text-slate-900">
                {plan.name}
              </h3>

              <p className="mt-3 text-slate-600">
                {plan.description}
              </p>

              <div className="mt-6">
                <span className="text-5xl font-bold text-slate-900">
                  {plan.price}
                </span>
                <span className="text-slate-500">/month</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-slate-700"
                  >
                    <Check
                      size={18}
                      className="text-green-500"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`
                  mt-8 w-full py-3 rounded-xl font-semibold transition-all duration-300
                  ${
                    plan.popular
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }
                `}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;