export type Lang = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface SiteData {
  theme: {
    primary: string;
    primaryDark: string;
    accent: string;
    accentLight: string;
    gradient: string;
  };
  branding: {
    monogram: string;
    monogramSub: string;
  };
  hero: {
    name: LocalizedText;
    role: LocalizedText;
    tagline: LocalizedText;
    intro: LocalizedText;
    portraitNoteTitle: LocalizedText;
    portraitNoteText: LocalizedText;
    location: LocalizedText;
    ctaPrimary: LocalizedText;
    ctaSecondary: LocalizedText;
    stats: { value: string; label: LocalizedText }[];
  };
  about: {
    heading: LocalizedText;
    subheading: LocalizedText;
    paragraphs: LocalizedText[];
    highlights: { title: LocalizedText; desc: LocalizedText }[];
  };
  companies: {
    heading: LocalizedText;
    subheading: LocalizedText;
    additionalEntities: LocalizedText;
    identityLabels: {
      parent: LocalizedText;
      relationship: LocalizedText;
      company: LocalizedText;
    };
    items: {
      logo: string;
      logoWordmark?: { primary: LocalizedText; secondary: LocalizedText };
      name: LocalizedText;
      role: LocalizedText;
      desc: LocalizedText;
      location: LocalizedText;
    }[];
  };
  products: {
    heading: LocalizedText;
    subheading: LocalizedText;
    groups: {
      title: LocalizedText;
      items: LocalizedText[];
    }[];
  };
  services: {
    heading: LocalizedText;
    subheading: LocalizedText;
    items: {
      title: LocalizedText;
      code: string;
      desc: LocalizedText;
      points: LocalizedText[];
    }[];
  };
  certifications: {
    heading: LocalizedText;
    subheading: LocalizedText;
    items: { name: string; desc: LocalizedText }[];
  };
  contact: {
    heading: LocalizedText;
    subheading: LocalizedText;
    offices: {
      title: LocalizedText;
      region: LocalizedText;
      lines: LocalizedText[];
      mapQuery: string;
    }[];
    phoneLabel: LocalizedText;
    mobileLabel: LocalizedText;
    emailLabel: LocalizedText;
    faxLabel: LocalizedText;
    webLabel: LocalizedText;
    phone: string;
    mobile: string;
    email: string;
    fax: string;
    websites: string[];
    cta: LocalizedText;
  };
  footer: {
    tagline: LocalizedText;
    rights: LocalizedText;
    backToTop: LocalizedText;
  };
  nav: {
    about: LocalizedText;
    companies: LocalizedText;
    products: LocalizedText;
    services: LocalizedText;
    certifications: LocalizedText;
    contact: LocalizedText;
  };
}

export const siteData: SiteData = {
  theme: {
    primary: "#1d4ed8",
    primaryDark: "#1e3a8a",
    accent: "#f97316",
    accentLight: "#ffedd5",
    gradient: "linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)",
  },
  branding: {
    monogram: "SPDG",
    monogramSub: "SIAM PRO DYECHEM",
  },
  hero: {
    name: { en: "Md. Rakibul Islam", bn: "মোঃ রাকিবুল ইসলাম" },
    role: { en: "Manager — Sales & Business Development", bn: "ম্যানেজার — সেলস ও বিজনেস ডেভেলপমেন্ট" },
    tagline: {
      en: "Helping Bangladesh’s textile makers get the right dyes and auxiliaries.",
      bn: "বাংলাদেশের টেক্সটাইল শিল্পের জন্য সঠিক ডাই ও অক্সিলিয়ারি পৌঁছে দিতে কাজ করি।",
    },
    intro: {
      en: "I lead sales and business development for Hwa Tai Industry in Bangladesh. I work with textile mills and garment manufacturers on dyes, auxiliaries, product enquiries and follow-through with technical teams.",
      bn: "আমি বাংলাদেশে Hwa Tai Industry-এর সেলস ও বিজনেস ডেভেলপমেন্ট পরিচালনা করি। টেক্সটাইল মিল ও পোশাক প্রস্তুতকারকদের ডাই, অক্সিলিয়ারি, পণ্যের চাহিদা এবং টেকনিক্যাল টিমের সঙ্গে পরবর্তী সহায়তা নিয়ে কাজ করি।",
    },
    portraitNoteTitle: { en: "Hwa Tai Bangladesh", bn: "হোয়া তাই বাংলাদেশ" },
    portraitNoteText: { en: "Sales & Business Development", bn: "সেলস ও বিজনেস ডেভেলপমেন্ট" },
    location: { en: "Bangladesh office · Uttara, Dhaka", bn: "বাংলাদেশ অফিস · উত্তরা, ঢাকা" },
    ctaPrimary: { en: "What I Do", bn: "আমি যা করি" },
    ctaSecondary: { en: "Contact Me", bn: "যোগাযোগ করুন" },
    stats: [
      { value: "10+", label: { en: "Years in sales & BD", bn: "সেলস ও বিজনেস ডেভেলপমেন্টে বছর" } },
      { value: "1992", label: { en: "Hwa Tai founded", bn: "হোয়া তাই প্রতিষ্ঠিত" } },
      { value: "2008", label: { en: "Hwa Tai joined SPDG", bn: "Hwa Tai, SPDG-তে যুক্ত হয়" } },
      { value: "2009", label: { en: "Hwa Tai in Bangladesh", bn: "বাংলাদেশে Hwa Tai" } },
    ],
  },
  about: {
    heading: { en: "About Me", bn: "আমার সম্পর্কে" },
    subheading: { en: "Sales, product guidance and customer support for Bangladesh’s textile industry.", bn: "বাংলাদেশের টেক্সটাইল শিল্পে সেলস, পণ্য পরামর্শ ও গ্রাহক সহায়তা।" },
    paragraphs: [
      {
        en: "I’m Rakibul Islam, Manager — Sales & Business Development at Hwa Tai Industry in Bangladesh. I bring 10+ years of experience in textile chemical sales, customer relationships and business development.",
        bn: "আমি রাকিবুল ইসলাম, বাংলাদেশে Hwa Tai Industry-এর Manager — Sales & Business Development। টেক্সটাইল কেমিক্যালস সেলস, গ্রাহক সম্পর্ক ও বিজনেস ডেভেলপমেন্টে আমার ১০ বছরের বেশি অভিজ্ঞতা রয়েছে।",
      },
      {
        en: "I support textile mills, garment manufacturers and dyeing, printing and finishing units across Bangladesh. My work covers customer enquiries, product selection, commercial follow-up and coordination with technical colleagues on application support.",
        bn: "আমি বাংলাদেশের টেক্সটাইল মিল, পোশাক প্রস্তুতকারক এবং ডাইং, প্রিন্টিং ও ফিনিশিং ইউনিটকে সহায়তা করি। গ্রাহকের প্রশ্ন, পণ্য নির্বাচন, বাণিজ্যিক ফলো-আপ এবং অ্যাপ্লিকেশন সহায়তায় টেকনিক্যাল সহকর্মীদের সঙ্গে সমন্বয় করি।",
      },
    ],
    highlights: [
      { title: { en: "Sales & business development", bn: "সেলস ও বিজনেস ডেভেলপমেন্ট" }, desc: { en: "Customer enquiries, account development, quotations and commercial follow-up.", bn: "গ্রাহকের প্রশ্ন, অ্যাকাউন্ট উন্নয়ন, কোটেশন ও বাণিজ্যিক ফলো-আপ।" } },
      { title: { en: "Textile customers", bn: "টেক্সটাইল গ্রাহক" }, desc: { en: "Textile mills, garment manufacturers and wet-processing units across Bangladesh.", bn: "বাংলাদেশের টেক্সটাইল মিল, পোশাক প্রস্তুতকারক ও ওয়েট-প্রসেসিং ইউনিট।" } },
      { title: { en: "Product expertise", bn: "পণ্য সম্পর্কে দক্ষতা" }, desc: { en: "Dyes and auxiliaries for pre-treatment, dyeing, printing and finishing.", bn: "প্রি-ট্রিটমেন্ট, ডাইং, প্রিন্টিং ও ফিনিশিংয়ের ডাই ও অক্সিলিয়ারি।" } },
    ],
  },
  companies: {
    heading: { en: "The group I work with", bn: "যে গ্রুপে আমি কাজ করি" },
    subheading: { en: "Hwa Tai Industry is part of Siam Pro Dyechem Group.", bn: "Hwa Tai Industry, Siam Pro Dyechem Group-এর অংশ।" },
    identityLabels: {
      parent: { en: "PARENT GROUP", bn: "মূল গ্রুপ" },
      relationship: { en: "PART OF", bn: "এর অংশ" },
      company: { en: "GROUP COMPANY", bn: "গ্রুপ প্রতিষ্ঠান" },
    },
    additionalEntities: {
      en: "The group also includes Piriya Property Development Co., Ltd., Progress Chemical Co., Ltd. in Taiwan and Siam Pro (Private) Limited in Pakistan.",
      bn: "গ্রুপের অন্যান্য প্রতিষ্ঠান হলো Piriya Property Development Co., Ltd., তাইওয়ানের Progress Chemical Co., Ltd. এবং পাকিস্তানের Siam Pro (Private) Limited।",
    },
    items: [
      {
        logo: "/images/logo/hwa-tai-logo.png",
        name: { en: "Hwa Tai Industry Co., Ltd.", bn: "হোয়া তাই ইন্ডাস্ট্রি কো., লিমিটেড" },
        role: { en: "Colorants division · est. 1992", bn: "কালার্যান্টস বিভাগ · প্রতিষ্ঠিত ১৯৯২" },
        desc: {
          en: "Hwa Tai began as a dyestuff manufacturer in 1992 and joined Siam Pro Dyechem Group in 2008. Its range includes reactive, disperse, acid and acrylic dyes, plus pigment emulsions.",
          bn: "Hwa Tai ১৯৯২ সালে ডাই প্রস্তুতকারক হিসেবে যাত্রা শুরু করে এবং ২০০৮ সালে Siam Pro Dyechem Group-এ যুক্ত হয়। এর পণ্যে রিয়েক্টিভ, ডিসপার্স, অ্যাসিড ও অ্যাক্রিলিক ডাই এবং পিগমেন্ট ইমালশন রয়েছে।",
        },
        location: { en: "Samut Prakan, Thailand", bn: "সমুত প্রাকান, থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/siampro-logo.png",
        name: { en: "Siam Pro (Thailand) Co., Ltd.", bn: "সিয়াম প্রো (থাইল্যান্ড) কো., লিমিটেড" },
        role: { en: "Textile auxiliaries · est. 1987", bn: "টেক্সটাইল অক্সিলিয়ারি · প্রতিষ্ঠিত ১৯৮৭" },
        desc: {
          en: "Siam Pro supplies auxiliaries for pre-treatment, dyeing, printing, finishing and washing. Its Samut Sakhon plant has an annual capacity of 25,000 metric tons.",
          bn: "Siam Pro প্রি-ট্রিটমেন্ট, ডাইং, প্রিন্টিং, ফিনিশিং ও ওয়াশিংয়ের অক্সিলিয়ারি সরবরাহ করে। সমুত সাখোন প্ল্যান্টের বার্ষিক উৎপাদনক্ষমতা ২৫,০০০ মেট্রিক টন।",
        },
        location: { en: "Samut Sakhon, Thailand", bn: "সমুত সাখোন, থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/siam-takam-logo.png",
        name: { en: "Siam Takamatsu Chemical Co., Ltd.", bn: "সিয়াম তাকামাতসু কেমিক্যাল কো., লিমিটেড" },
        role: { en: "Joint venture · est. 2002", bn: "যৌথ উদ্যোগ · প্রতিষ্ঠিত ২০০২" },
        desc: {
          en: "Siam Takamatsu supplies all-in-one detergents, dyeing auxiliaries and functional finishes.",
          bn: "Siam Takamatsu অল-ইন-ওয়ান ডিটারজেন্ট, ডাইং অক্সিলিয়ারি ও ফাংশনাল ফিনিশ সরবরাহ করে।",
        },
        location: { en: "Thailand", bn: "থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/protex-mark.png",
        logoWordmark: {
          primary: { en: "PROTEX", bn: "প্রোটেক্স" },
          secondary: { en: "CHEMICALS", bn: "কেমিক্যালস" },
        },
        name: { en: "Protex Chemicals Co., Ltd.", bn: "প্রোটেক্স কেমিক্যালস কো., লিমিটেড" },
        role: { en: "Basic chemicals · est. 1991", bn: "বেসিক কেমিক্যালস · প্রতিষ্ঠিত ১৯৯১" },
        desc: {
          en: "Protex imports basic chemicals to complement Siam Pro’s product range and supplies industrial customers in Thailand.",
          bn: "Protex Siam Pro-এর পণ্য তালিকা পূরণে বেসিক কেমিক্যালস আমদানি করে এবং থাইল্যান্ডের শিল্পগ্রাহকদের সরবরাহ করে।",
        },
        location: { en: "Thailand", bn: "থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/hwa-tai-logo.png",
        name: { en: "Hwa Tai Industry Bangladesh", bn: "হোয়া তাই ইন্ডাস্ট্রি বাংলাদেশ" },
        role: { en: "Bangladesh office · since 2009", bn: "বাংলাদেশ অফিস · ২০০৯ সাল থেকে" },
        desc: {
          en: "Hwa Tai Bangladesh has an office and warehouse in Uttara, Dhaka. Its local sales and technical teams support customers across Bangladesh.",
          bn: "Hwa Tai Bangladesh-এর অফিস ও গুদাম ঢাকার উত্তরা এলাকায়। স্থানীয় সেলস ও টেকনিক্যাল টিম সারা বাংলাদেশের গ্রাহকদের সহায়তা করে।",
        },
        location: { en: "Uttara, Dhaka", bn: "উত্তরা, ঢাকা" },
      },
    ],
  },
  products: {
    heading: { en: "Products I work with", bn: "যেসব পণ্য নিয়ে কাজ করি" },
    subheading: { en: "Dyes and chemicals used throughout textile processing.", bn: "টেক্সটাইল প্রসেসিংয়ের প্রতিটি ধাপে ব্যবহৃত ডাই ও কেমিক্যালস।" },
    groups: [
      {
        title: { en: "Dyes & pigments", bn: "ডাই ও পিগমেন্ট" },
        items: [
          { en: "Reactive dyes (dyeing & printing)", bn: "রিয়েক্টিভ ডাই (ডাইং ও প্রিন্টিং)" },
          { en: "Disperse dyes (polyester)", bn: "ডিসপার্স ডাই (পলিয়েস্টার)" },
          { en: "Acid dyes (nylon & wool)", bn: "অ্যাসিড ডাই (নাইলন ও উল)" },
          { en: "Acrylic dyes", bn: "অ্যাক্রিলিক ডাই" },
          { en: "Pigment emulsions", bn: "পিগমেন্ট ইমালশন" },
        ],
      },
      {
        title: { en: "Textile Auxiliaries", bn: "টেক্সটাইল অক্সিলিয়ারি" },
        items: [
          { en: "Pre-treatment agents", bn: "প্রি-ট্রিটমেন্ট এজেন্ট" },
          { en: "Dyeing auxiliaries", bn: "ডাইং অক্সিলিয়ারি" },
          { en: "Printing products", bn: "প্রিন্টিং পণ্য" },
          { en: "Finishing agents", bn: "ফিনিশিং এজেন্ট" },
          { en: "Washing agents", bn: "ওয়াশিং এজেন্ট" },
          { en: "Enzymes & special agents", bn: "এনজাইম ও বিশেষ এজেন্ট" },
        ],
      },
      {
        title: { en: "Basic Chemicals", bn: "বেসিক রাসায়নিক" },
        items: [
          { en: "Basic industrial raw chemicals", bn: "শিল্পে ব্যবহৃত বেসিক কাঁচামাল কেমিক্যালস" },
          { en: "Sourcing from direct manufacturers", bn: "সরাসরি উৎপাদনকারীদের কাছ থেকে সংগ্রহ" },
          { en: "Local stock and supply in Thailand", bn: "থাইল্যান্ডে স্থানীয় মজুত ও সরবরাহ" },
        ],
      },
      {
        title: { en: "Textile care", bn: "টেক্সটাইল কেয়ার" },
        items: [
          { en: "Laundry chemicals", bn: "লন্ড্রি কেমিক্যালস" },
          { en: "Chemical dispensing equipment", bn: "কেমিক্যাল ডিসপেন্সিং যন্ত্রপাতি" },
          { en: "After-sales support", bn: "বিক্রয়-পরবর্তী সহায়তা" },
        ],
      },
    ],
  },
  services: {
    heading: { en: "How I support customers", bn: "যেভাবে গ্রাহকদের সহায়তা করি" },
    subheading: { en: "From product enquiries to technical coordination on the factory floor.", bn: "পণ্যের খোঁজ থেকে ফ্যাক্টরিতে টেকনিক্যাল সমন্বয় পর্যন্ত।" },
    items: [
      {
        title: { en: "Sales & Product Guidance", bn: "সেলস ও পণ্য পরামর্শ" },
        code: "01",
        desc: {
          en: "I help customers identify suitable dyes and auxiliaries, then keep enquiries, quotations and follow-up moving.",
          bn: "গ্রাহকের প্রয়োজন অনুযায়ী ডাই ও অক্সিলিয়ারি বেছে নিতে সহায়তা করি এবং প্রশ্ন, কোটেশন ও ফলো-আপ এগিয়ে নিই।",
        },
        points: [
          { en: "Customer and product enquiries", bn: "গ্রাহক ও পণ্যসংক্রান্ত প্রশ্ন" },
          { en: "Commercial follow-up", bn: "বাণিজ্যিক ফলো-আপ" },
          { en: "Account development", bn: "অ্যাকাউন্ট উন্নয়ন" },
        ],
      },
      {
        title: { en: "Application Coordination", bn: "অ্যাপ্লিকেশন সমন্বয়" },
        code: "02",
        desc: {
          en: "I connect customers with technical colleagues for trials, shade evaluation and production troubleshooting.",
          bn: "ট্রায়াল, শেড মূল্যায়ন ও উৎপাদন সমস্যার সমাধানে গ্রাহকদের টেকনিক্যাল সহকর্মীদের সঙ্গে যুক্ত করি।",
        },
        points: [
          { en: "Dyeing and printing trials", bn: "ডাইং ও প্রিন্টিং ট্রায়াল" },
          { en: "Lab-to-bulk matching", bn: "ল্যাব-টু-বাল্ক ম্যাচিং" },
          { en: "Technical team coordination", bn: "টেকনিক্যাল টিমের সঙ্গে সমন্বয়" },
        ],
      },
      {
        title: { en: "Customer Follow-up", bn: "গ্রাহক ফলো-আপ" },
        code: "03",
        desc: {
          en: "I stay close to customers through product updates, documentation and after-sales communication.",
          bn: "পণ্যের আপডেট, ডকুমেন্টেশন ও বিক্রয়-পরবর্তী যোগাযোগের মাধ্যমে গ্রাহকদের পাশে থাকি।",
        },
        points: [
          { en: "Product information", bn: "পণ্যের তথ্য" },
          { en: "Documentation support", bn: "ডকুমেন্টেশন সহায়তা" },
          { en: "After-sales communication", bn: "বিক্রয়-পরবর্তী যোগাযোগ" },
        ],
      },
    ],
  },
  certifications: {
    heading: { en: "Standards & sustainability", bn: "স্ট্যান্ডার্ড ও টেকসই উদ্যোগ" },
    subheading: { en: "Company certifications and product-level registrations.", bn: "কোম্পানি-স্তরের সার্টিফিকেশন ও পণ্য-স্তরের রেজিস্ট্রেশন।" },
    items: [
      { name: "ISO 14001:2015", desc: { en: "Environmental management certification for Siam Pro (Thailand) and Siam Takamatsu Chemical.", bn: "Siam Pro (Thailand) ও Siam Takamatsu Chemical-এর পরিবেশ ব্যবস্থাপনা সার্টিফিকেশন।" } },
      { name: "TGO CFO", desc: { en: "Organization carbon footprint certification awarded to Siam Pro (Thailand).", bn: "Siam Pro (Thailand)-কে দেওয়া প্রতিষ্ঠানের কার্বন ফুটপ্রিন্ট সার্টিফিকেশন।" } },
      { name: "bluesign®", desc: { en: "Named in SPDG's ecological product-registration program.", bn: "SPDG-এর পরিবেশগত পণ্য রেজিস্ট্রেশন কর্মসূচিতে উল্লেখিত।" } },
      { name: "OEKO-TEX®", desc: { en: "Named in SPDG's ecological product-registration program.", bn: "SPDG-এর পরিবেশগত পণ্য রেজিস্ট্রেশন কর্মসূচিতে উল্লেখিত।" } },
      { name: "GOTS", desc: { en: "Named in SPDG's ecological product-registration program.", bn: "SPDG-এর পরিবেশগত পণ্য রেজিস্ট্রেশন কর্মসূচিতে উল্লেখিত।" } },
      { name: "ZDHC", desc: { en: "Product registrations are listed for some group products.", bn: "গ্রুপের কিছু পণ্যের জন্য রেজিস্ট্রেশন তালিকাভুক্ত।" } },
    ],
  },
  contact: {
    heading: { en: "Get In Touch", bn: "যোগাযোগ করুন" },
    subheading: { en: "For business enquiries about textile dyes and chemicals.", bn: "টেক্সটাইল ডাই ও কেমিক্যালস বিষয়ে ব্যবসায়িক যোগাযোগের জন্য।" },
    offices: [
      {
        title: { en: "Bangladesh Office", bn: "বাংলাদেশ অফিস" },
        region: { en: "Uttara · Dhaka", bn: "উত্তরা · ঢাকা" },
        lines: [
          { en: "Rahman Garden, House 3 (2nd Floor)", bn: "রহমান গার্ডেন, বাড়ি ৩ (২য় তলা)" },
          { en: "Road 7, Sector 4, Uttara", bn: "রোড ৭, সেক্টর ৪, উত্তরা" },
          { en: "Dhaka 1230, Bangladesh", bn: "ঢাকা ১২৩০, বাংলাদেশ" },
        ],
        mapQuery: "Rahman Garden, House 3, Road 7, Sector 4, Uttara, Dhaka 1230, Bangladesh",
      },
      {
        title: { en: "Hwa Tai Industry Factory", bn: "Hwa Tai Industry কারখানা" },
        region: { en: "Bangpoo · Samut Prakan", bn: "ব্যাংপু · সমুত প্রাকান" },
        lines: [
          { en: "582 Moo 4, Bangpoo Industrial Estate", bn: "৫৮২ মোও ৪, ব্যাংপু ইন্ডাস্ট্রিয়াল এস্টেট" },
          { en: "Soi 13B, Sukhumvit Road, Praksa", bn: "সোই ১৩বি, সুখুমভিট রোড, প্রাকসা" },
          { en: "Samut Prakan 10280, Thailand", bn: "সমুত প্রাকান ১০২৮০, থাইল্যান্ড" },
        ],
        mapQuery: "Hwa Tai Industry Co., Ltd., 582 Moo 4, Bangpoo Industrial Estate, Soi 13B, Sukhumvit Road, Praksa, Samut Prakan 10280, Thailand",
      },
    ],
    phoneLabel: { en: "Cell", bn: "সেল" },
    mobileLabel: { en: "Cell", bn: "সেল" },
    emailLabel: { en: "Email", bn: "ইমেইল" },
    faxLabel: { en: "Fax", bn: "ফ্যাক্স" },
    webLabel: { en: "Web", bn: "ওয়েব" },
    phone: "+8801711-836484",
    mobile: "+8801711-836484",
    email: "rakibul@hwa-tai.com",
    fax: "",
    websites: ["www.siamprogroup.com", "www.hwa-tai.com"],
    cta: { en: "Email Me Now", bn: "এখনই ইমেইল করুন" },
  },
  footer: {
    tagline: { en: "Hwa Tai Industry · Bangladesh", bn: "হোয়া তাই ইন্ডাস্ট্রি · বাংলাদেশ" },
    rights: { en: "Hwa Tai Industry · Siam Pro Dyechem Group", bn: "হোয়া তাই ইন্ডাস্ট্রি · সিয়াম প্রো ডাইকেম গ্রুপ" },
    backToTop: { en: "Back to top", bn: "উপরে ফিরে যান" },
  },
  nav: {
    about: { en: "About", bn: "আমার সম্পর্কে" },
    companies: { en: "Group", bn: "গ্রুপ" },
    products: { en: "Products", bn: "পণ্য" },
    services: { en: "Services", bn: "সেবা" },
    certifications: { en: "Certifications", bn: "সার্টিফিকেশন" },
    contact: { en: "Contact", bn: "যোগাযোগ" },
  },
};
