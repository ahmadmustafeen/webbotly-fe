import { BadgeCheck, Star } from "lucide-react";
import { HeadingWithSub } from './HeadingWithSub';

interface Testimonial {
  company: string;
  companyIcon: string;
  rating: number;
  quote: string;
  author: string;
  role: string;
  avatarInitials: string;
  avatarColor: string;
}

const testimonials: Testimonial[] = [
  {
    company: "Magnolia",
    companyIcon: "M",
    rating: 5,
    quote:
      "The AI chatbot transformed how we handle customer queries. It reduced our support workload and improved response times instantly.",
    author: "Ammar Foley",
    role: "COO, OdeaoLabs",
    avatarInitials: "AF",
    avatarColor: "bg-rose-100 text-rose-700",
  },
  {
    company: "Wildcrafted",
    companyIcon: "W",
    rating: 5,
    quote:
      "We integrated webbotly into our website in minutes. It engages visitors 24/7 and has significantly boosted our conversions.",
    author: "John Zellers",
    role: "Engineering Manager",
    avatarInitials: "JZ",
    avatarColor: "bg-blue-100 text-blue-700",
  },
  {
    company: "Ikigai Labs",
    companyIcon: "I",
    rating: 5,
    quote:
      "The customization and ease of use are outstanding. It feels like having a smart assistant handling our customer interactions.",
    author: "Sara Kim",
    role: "Head of Design",
    avatarInitials: "SK",
    avatarColor: "bg-purple-100 text-purple-700",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function CompanyBadge({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-8 h-8 rounded-md bg-gray-800 text-white text-sm font-bold flex items-center justify-center">
        {icon}
      </span>
      <span className="font-bold text-gray-900 text-lg">{name}</span>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section className="w-full bg-white px-4 py-20 sm:px-6 lg:px-8">

      <div className="text-center mb-14">
        <HeadingWithSub
          subHeading="Rated 4.9/5 by 1,000+ businesses"
          heading="Trusted by teams worldwide"
        />
        <p className="text-gray-600 max-w-xl mx-auto text-base sm:text-lg leading-relaxed mt-5">
          From startups to growing businesses, our AI chatbot is helping teams
          automate support, engage customers, and drive better results—faster and
          more efficiently.
        </p>
      </div>


      <div className="max-w-312.5 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col gap-5 shadow-sm hover:shadow-md transition-shadow duration-200"
          >

            <div className="flex items-center justify-between">
              <CompanyBadge name={t.company} icon={t.companyIcon} />
              <StarRating count={t.rating} />
            </div>


            <p className="text-gray-700 text-lg sm:text-xl leading-relaxed flex-1">
              {t.quote}
            </p>


            <div className="flex items-center gap-3 mt-auto pt-3 border-t border-gray-100">
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${t.avatarColor}`}
              >
                {t.avatarInitials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-semibold text-gray-900">
                    {t.author}
                  </span>
                  <BadgeCheck size={16} className="text-[#2563eb]" />
                </div>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}