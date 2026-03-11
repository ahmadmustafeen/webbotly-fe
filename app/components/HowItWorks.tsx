import { HeadingWithSub } from './HeadingWithSub';

interface Step {
  number: number;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Create an account",
    description:
      "Creating account to our website and use it for your required time. We always ready to give you support all the time.",
    imageUrl:
      "/svg/illutration-01.svg",
    imageAlt: "Create an account illustration",
  },
  {
    number: 2,
    title: "Customize Your Dashboard",
    description:
      "Tailor your Fixora dashboard to suit your organization's unique needs. Set up the metrics, reports and alerts.",
    imageUrl:
      "/svg/illutration-02.svg",
    imageAlt: "Customize dashboard illustration",
  },
  {
    number: 3,
    title: "Start Managing Finance",
    description:
      "With everything set up, you're ready to manage your finances with ease. Access real-time insights.",
    imageUrl:
     "/svg/illutration-03.svg",
    imageAlt: "Start managing finance illustration",
  },
];

export function HowItWorks() {
  return (
    <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">
     
      <HeadingWithSub 
        subHeading="How it works"
        heading="Set up Fixora for your organization in 3 steps."
      />

      
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 items-start mt-16">
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex flex-col items-center text-center gap-5"
          >
           
            <div className="w-16 h-16 rounded-full bg-[#2563eb] flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shrink-0">
              {step.number}
            </div>

            
            <div className="w-full rounded-2xl overflow-hidden ">
              <img
                src={step.imageUrl}
                alt={step.imageAlt}
                className="w-full h-48 sm:h-44 lg:h-52 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    `https://placehold.co/400x280/e0f2fe/2563eb?text=Step+${step.number}`;
                }}
              />
            </div>

            
            <div className="flex flex-col gap-3">
              <h3 className="text-2xl font-semibold text-gray-900 tracking-tighter">{step.title}</h3>
              <p className="text-lg text-gray-500 leading-snug max-w-sm mx-auto">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
