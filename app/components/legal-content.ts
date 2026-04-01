
export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageData {
  title: string;
  lastUpdated: string;
  intro: string[];
  sections: LegalSection[];
}


export const termsData: LegalPageData = {
  title: "Terms of Use",
  lastUpdated: "1st Apr, 2026",
  intro: [
    "Welcome to Webbotly. By using our AI chatbot platform, you agree to these Terms of Use. Please read them carefully, as they govern your access, use, and interactions with our services.",
  ],
  sections: [
    {
      heading: "Disclaimers",
      paragraphs: [
        "Webbotly provides AI chatbot services 'as is' and makes no guarantees regarding accuracy, reliability, or performance. Use of our platform is at your own risk.",
        "We do not assume liability for any indirect, incidental, or consequential damages resulting from the use of our services.",
      ],
    },
    {
      heading: "Limitation on Liability",
      paragraphs: [
        "Webbotly shall not be liable for any loss, damage, or expenses arising from your use of our platform, including business interruptions or data loss.",
        "This limitation applies to all claims, whether based in contract, tort, or otherwise, even if we were advised of the possibility of such damages.",
      ],
    },
    {
      heading: "Copyright Policy",
      paragraphs: [
        "All content, code, designs, and intellectual property on Webbotly are protected under copyright law. Unauthorized copying or redistribution is prohibited.",
        "You may not resell, redistribute, or use the platform’s code or AI models as a standalone product without explicit permission.",
      ],
    },
    {
      heading: "General",
      paragraphs: [
        "These Terms of Use constitute the entire agreement between you and Webbotly regarding our services and supersede any prior agreements.",
        "We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the revised terms.",
      ],
    },
  ],
};


export const privacyData: LegalPageData = {
  title: "Privacy Policy",
  lastUpdated: "1st Apr, 2026",
  intro: [
    "At Webbotly, your privacy is a top priority. This Privacy Policy explains how we collect, use, and protect personal information when you use our AI chatbot platform.",
    "We are committed to transparency, security, and giving you control over your data while providing intelligent chatbot solutions that enhance your website experience.",
  ],
  sections: [
    {
      heading: "Personal Information We Collect",
      paragraphs: [
        "We may collect personal information that you provide directly when signing up, contacting support, or using our services. We also gather certain data automatically to improve the performance of our AI chatbots.",
      ],
      bullets: [
        "Contact details: name, email, company, and website information.",
        "Usage data: interactions with the chatbot, pages visited, and feature usage.",
        "Technical data: browser type, device information, and IP address.",
      ],
    },
    {
      heading: "Why We Collect and Use Your Information",
      paragraphs: [
        "We use your information to provide, maintain, and improve our AI chatbot platform. Your data helps us deliver smarter responses, optimize performance, and provide personalized support.",
      ],
      bullets: [
        "To operate and maintain the AI chatbot services.",
        "To analyze usage and improve AI performance and features.",
        "To communicate updates, support, and relevant service notifications.",
        "To ensure security and prevent unauthorized access.",
      ],
    },
    {
      heading: "Data Sharing and Security",
      paragraphs: [
        "We do not sell your personal information. Data may only be shared with trusted third parties to provide and maintain our services. We implement industry-standard security measures to protect your information.",
      ],
      bullets: [
        "Data encryption both in transit and at rest.",
        "Access restricted to authorized personnel only.",
        "Regular audits and compliance with relevant privacy laws.",
      ],
    },
    {
      heading: "Your Privacy Rights",
      paragraphs: [
        "You have the right to access, update, or delete your personal information. You can also opt out of marketing communications and request restrictions on how we process your data.",
      ],
      bullets: [
        "Access and obtain a copy of your personal data.",
        "Request corrections to any inaccurate information.",
        "Delete your account and associated data.",
        "Opt out of promotional emails and communications.",
      ],
    },
    {
      heading: "Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy periodically. Continued use of our services after changes indicates your acceptance of the revised terms. We encourage you to review this page regularly.",
      ],
      bullets: [],
    },
  ],
};