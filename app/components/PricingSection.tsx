import { Check, Gem } from "lucide-react";
import { HeadingWithSub } from './HeadingWithSub';

interface PricingFeature {
  text: string;
}

interface PricingPlan {
  name: string;
  price: number;
  description: string;
  features: PricingFeature[];
  highlighted: boolean;
  badge?: string;
}

const plans: PricingPlan[] = [
  {
    name: "Starter plan",
    price: 199,
    description: "Perfect to get started with Fixora",
    highlighted: false,
    features: [
      { text: "Access to all basic features" },
      { text: "Basic reporting and analytics" },
      { text: "Up to 10 individual users" },
      { text: "20 GB individual data each user" },
    ],
  },
  {
    name: "Premium plan",
    price: 299,
    description: "For freelancers and their clients.",
    highlighted: true,
    badge: "Best value",
    features: [
      { text: "200+ integrations" },
      { text: "Advanced reporting and analytics" },
      { text: "Up to 20 individual users" },
      { text: "40GB individual data each user" },
      { text: "Priority chat and email support" },
      { text: "Advanced task management" },
    ],
  },
  {
    name: "Business plan",
    price: 799,
    description: "for larger teams and enterprises",
    highlighted: false,
    features: [
      { text: "Advanced custom fields" },
      { text: "Audit log and data history" },
      { text: "Unlimited individual users" },
      { text: "Unlimited individual data" },
    ],
  },
];

export function PricingSection() {
  return (
    <section
      className="relative w-full px-4 py-28 sm:px-6 lg:px-8 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #daeef8 0%, #edf6fb 60%, #f0f8fd 100%)",
      }}
    >

      <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 pointer-events-none z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/shape-price.svg"
          alt="decoration"
          className="w-full h-full object-cover"
        />
      </div>



      {/* header */}
      <div className="text-center mb-16 relative z-10">
        <HeadingWithSub
          subHeading="Pricing"
          heading="Pricing Plans for Financial Planning."
        />
        <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed mt-5">
          We&apos;ve designed our solutions to support every stage of your
          growth. With us, launching a SaaS showcase is faster and easier than
          ever.
        </p>
      </div>

      {/* cards */}
      <div className="max-w-[1350px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-10">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-10 flex flex-col gap-7 ${plan.highlighted
                ? "bg-[#2563eb] text-white shadow-2xl md:-mt-8 md:pb-20"
                : "bg-white text-gray-900 shadow-md min-h-[600px]"
              }`}
          >
            {/* badge */}
            {plan.badge && (
              <span className="absolute top-4 right-4 flex items-center gap-1.5 bg-amber-400 text-gray-900 text-base font-semibold px-4 py-1 rounded-md">
                <Gem size={13} />
                {plan.badge}
              </span>
            )}

            {/* plan-name */}
            <span
              className={`inline-block text-base font-semibold px-5 py-1 rounded-md w-fit ${plan.highlighted
                  ? "bg-white/20 text-white"
                  : "bg-[#2563eb] text-white"
                }`}
            >
              {plan.name}
            </span>

            {/* price */}
            <div>
              <p
                className={`text-4xl sm:text-5xl tracking-tighter font-bold  ${plan.highlighted ? "text-white" : "text-gray-900"
                  }`}
              >
                ${plan.price}
                <span className="text-4xl  sm:5xl font-large "> /mth</span>
              </p>
              <p
                className={`mt-3 text-lg  ${plan.highlighted ? "text-blue-200" : "text-gray-500"
                  }`}
              >
                {plan.description}
              </p>
            </div>

            <hr
              className={`border-0 h-px ${plan.highlighted ? "bg-white/20" : "bg-gray-200"
                }`}
            />

            {/* features */}
            <ul className="flex flex-col gap-4">
              {plan.features.map((feature) => (
                <li key={feature.text} className="flex items-center gap-3">
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${plan.highlighted
                        ? "bg-white/20 text-white"
                        : "bg-[#2563eb] text-white"
                      }`}
                  >
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <span
                    className={`text-lg ${plan.highlighted ? "text-blue-100" : "text-gray-600"
                      }`}
                  >
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* cta */}
            <button
              className={`mt-auto w-full py-4 rounded-xl font-semibold text-base transition-all duration-200 ${plan.highlighted
                  ? "bg-white text-[#2563eb] hover:bg-blue-50"
                  : "bg-[#2563eb] text-white hover:bg-blue-700"
                }`}
            >
              Choose a plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}