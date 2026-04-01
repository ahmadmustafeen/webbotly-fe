import { HeadingWithSub } from './HeadingWithSub';

interface Integration {
  name: string;
  bgColor: string;
  icon: string;
  imageUrl: string;
}

const integrations: Integration[] = [
  {
    name: "Next.js",
    bgColor: "bg-amber-50",
    icon: "",
    imageUrl: "/techs/nextjs.webp",
  },
  {
    name: "React Js",
    bgColor: "bg-blue-50",
    icon: "M",
    imageUrl: "/techs/reactjs.png",
  },
  {
    name: "Wordpress",
    bgColor: "bg-purple-50",
    icon: "#",
    imageUrl: "/techs/wordpress.png",
  },
  {
    name: "Shopify",
    bgColor: "bg-blue-50",
    icon: "PS",
    imageUrl: "/techs/shopify.svg",
  },
];

export function IntegrationsSection() {
  const row1 = integrations.slice(0, 6);

  return (
    <section
      className="relative w-full px-4 py-20 sm:px-6 lg:px-8 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #daeef8 0%, #edf6fb 60%, #f5fbff 100%)" }}
    >


      <div className="absolute top-0 right-0 w-64 h-64 hidden lg:block pointer-events-none z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/search.svg"
          alt="decoration"
          className="w-full h-full object-contain"
        />
      </div>


      <div className="absolute bottom-0 right-0 w-64 h-64 hidden lg:block pointer-events-none z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/circle-02.svg"
          alt="decoration"
          className="w-full h-full object-contain"
        />
      </div>


      <div className="absolute bottom-0 left-10 w-64 h-64 hidden lg:block pointer-events-none z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/svg/illustration-04.svg"
          alt="decoration"
          className="w-full h-full object-contain"
        />
      </div>


      <div className="text-center mb-14 relative z-10">
        <HeadingWithSub
          subHeading="Unified workflow"
          heading="Seamless Website Integration"
        />
        <p className="text-gray-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed mt-5">
          Easily integrate our AI chatbot into any platform—custom-built websites, web builders, or WordPress.
          No matter your setup, it fits right in, delivering a smooth, consistent experience while enhancing engagement and automating support.
        </p>
      </div>


      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4 relative z-10">

        <div className="flex flex-wrap justify-center gap-4">
          {row1.map((tool) => (
            <div
              key={tool.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white shadow-sm border border-white/60 flex items-center justify-center p-4 hover:shadow-md transition-shadow duration-200"
              title={tool.name}
            >
              <img
                src={tool.imageUrl}
                alt={tool.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-2xl font-bold text-[#2563eb]">${tool.icon}</span>`;
                  }
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}