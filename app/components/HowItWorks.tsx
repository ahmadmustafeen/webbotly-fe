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
    title: "Add your website URL",
    description:
      "Adding your website URL allows our AI to extract data and build a knowledge base.",
    imageUrl: "/svg/illutration-01.svg",
    imageAlt: "Website URL input and AI data extraction illustration",
  },
  {
    number: 2,
    title: "Customize the content",
    description:
      "Customize the content by adding or removing details so the chatbot is tailored to your needs.",
    imageUrl: "/svg/illutration-02.svg",
    imageAlt: "Chatbot content customization interface illustration",
  },
  {
    number: 3,
    title: "Deploy your chatbot",
    description:
      "Deploy your chatbot on your preferred platform with simple copy-and-paste code.",
    imageUrl: "/svg/illutration-03.svg",
    imageAlt: "Chatbot deployment across platforms illustration",
  },

];

export function HowItWorks() {
  return (
    <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">

      <HeadingWithSub
        subHeading="How it works"
        heading="Create a chatbot for your website in 3 steps."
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
