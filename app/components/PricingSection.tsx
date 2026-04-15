import { Check, Gem } from "lucide-react";
import { HeadingWithSub } from './HeadingWithSub';
import { useRouter } from "next/navigation";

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
    name: "Starter Plan",
    price: 5,
    description: "Perfect for small websites getting started with AI chatbots.",
    highlighted: false,
    features: [
      { text: "1 chatbot" },
      { text: "Up to 1,000 monthly messages" },
      { text: "Website data training" },
      { text: "Content customization" },
      { text: "Embed on any website" },
    ],
  },
  {
    name: "Pro Plan",
    price: 12,
    description: "Ideal for growing businesses that need more power and flexibility.",
    highlighted: true,
    badge: "Best Value",
    features: [
      { text: "3 chatbots" },
      { text: "Up to 5,000 monthly messages per chatbot" },
      { text: "Advanced customization & branding" },
      { text: "Integrations (WordPress, Webflow, etc.)" },
      { text: "Priority support" },
      { text: "Analytics & insights" },
    ],
  },
  {
    name: "Business Plan",
    price: 50,
    description: "Built for teams and high-traffic websites.",
    highlighted: false,
    features: [
      { text: "Unlimited chatbots" },
      { text: "Unlimited monthly messages" },
      { text: "Custom integrations & API access" },
      { text: "Team collaboration" },
      { text: "Dedicated support" },
      { text: "Advanced analytics & reporting" },
    ],
  },
];
export function PricingSection() {
  const router = useRouter()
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
          heading="Pricing Plans for Every Business"
        />
        <button onClick={() => router.push("/sign-up")} className=" rounded-lg px-5 py-2 bg-blue-600 cursor-pointer">Try Beta version for free</button>

        <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed mt-5">
          Choose a plan that fits your needs at every stage of growth.
          Our flexible pricing makes it easy to launch, scale, and get the most out of your AI chatbot—quickly and effortlessly.
        </p>
      </div>

      {/* cards */}
      <div className="max-w-337.5 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-10">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-10 flex flex-col gap-7 ${plan.highlighted
              ? "bg-linear-to-r from-[#0754ff] to-[#1c97dd] text-white shadow-2xl md:-mt-8 md:pb-20"
              : "bg-white text-gray-900 shadow-md min-h-150"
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
                : "bg-linear-to-r from-[#0754ff] to-[#1c97dd] text-white"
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
                <span className="text-4xl  sm:5xl font-large "> / month</span>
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
                      : "bg-[#0754ff] text-white"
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
              disabled
              className={`mt-auto disabled:bg-gray-300 w-full py-4 disabled:cursor-not-allowed rounded-xl font-semibold text-base transition-all duration-200`}
            //  ${plan.highlighted
            // ? "bg-white text-[#0754ff] hover:bg-blue-50 disabled:bg-gray-300"
            // : "bg-linear-to-r from-[#0754ff] to-[#1c97dd] text-white hover:bg-blue-700 disabled:bg-gray-300"
            // }
            >
              Continue
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}