import Breadcrumb from "@/app/components/breadcrumb";
import { privacyData } from "@/app/components/legal-content";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Privacy policy" },
        ]}
      />

      <main className="max-w-6xl mx-auto px-6 py-14">

     
        <h1 className="text-5xl font-semibold text-black text-center mb-12">
          {privacyData.title}
        </h1>

        
        <div className="flex flex-col gap-6 mb-14">
          {privacyData.intro.map((para, i) => (
            <p key={i} className="text-black text-xl leading-relaxed">
              {para}
            </p>
          ))}
        </div>

     
        <div className="space-y-14">
          {privacyData.sections.map((section, i) => (
            <section key={i}>

              
              <h3 className="text-3xl font-semibold text-black mb-6">
                {section.heading}
              </h3>

              
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mb-6 space-y-4 pl-6" style={{ listStyleType: "disc" }}>
                  {section.bullets.map((bullet, k) => (
                    <li key={k} className="text-black text-xl leading-relaxed" style={{ display: "list-item" }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

             
              {section.paragraphs.length > 0 && (
                <div className="flex flex-col gap-6">
                  {section.paragraphs.map((para, j) => (
                    <p key={j} className="text-black text-xl leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              )}

            </section>
          ))}
        </div>

       
        <p className="mt-16 text-md font-medium text-gray-900">
          Last updated: {privacyData.lastUpdated}
        </p>

      </main>
    </>
  );
}