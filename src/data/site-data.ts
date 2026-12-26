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
      lines: LocalizedText[];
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
      en: "Textile dyes, auxiliaries & business development.",
      bn: "টেক্সটাইল ডাই, অক্সিলিয়ারি ও বিজনেস ডেভেলপমেন্ট।",
    },
    intro: {
      en: "I work in sales and business development for Hwa Tai Industry in Bangladesh. Hwa Tai is the colorants division of Siam Pro Dyechem Group, with a published range of textile dyes and pigment emulsions.",
      bn: "আমি বাংলাদেশে Hwa Tai Industry-এর সেলস ও বিজনেস ডেভেলপমেন্ট বিভাগে কাজ করি। Hwa Tai হলো Siam Pro Dyechem Group-এর কালার্যান্টস বিভাগ; তাদের প্রকাশিত পণ্যের মধ্যে টেক্সটাইল ডাই ও পিগমেন্ট ইমালশন রয়েছে।",
    },
    portraitNoteTitle: { en: "Hwa Tai Bangladesh", bn: "হোয়া তাই বাংলাদেশ" },
    portraitNoteText: { en: "Sales & Business Development", bn: "সেলস ও বিজনেস ডেভেলপমেন্ট" },
    location: { en: "Bangladesh office · Uttara, Dhaka", bn: "বাংলাদেশ অফিস · উত্তরা, ঢাকা" },
    ctaPrimary: { en: "View Our Group", bn: "আমাদের গ্রুপ দেখুন" },
    ctaSecondary: { en: "Contact Me", bn: "যোগাযোগ করুন" },
    stats: [
      { value: "1987", label: { en: "Siam Pro founded", bn: "সিয়াম প্রো প্রতিষ্ঠিত" } },
      { value: "1992", label: { en: "Hwa Tai founded", bn: "হোয়া তাই প্রতিষ্ঠিত" } },
      { value: "2008", label: { en: "Joined the group", bn: "গ্রুপে যুক্ত" } },
      { value: "2009", label: { en: "In Bangladesh", bn: "বাংলাদেশে কার্যক্রম" } },
    ],
  },
  about: {
    heading: { en: "About Me", bn: "আমার সম্পর্কে" },
    subheading: { en: "Sales & business development at Hwa Tai Industry, Bangladesh.", bn: "বাংলাদেশে Hwa Tai Industry-এর সেলস ও বিজনেস ডেভেলপমেন্ট।" },
    paragraphs: [
      {
        en: "I serve as Manager — Sales & Business Development at Hwa Tai Industry Co., Ltd., working from the Bangladesh office in Uttara, Dhaka.",
        bn: "আমি Hwa Tai Industry Co., Ltd.-এ Manager — Sales & Business Development হিসেবে দায়িত্ব পালন করি এবং ঢাকার উত্তরা বাংলাদেশ অফিস থেকে কাজ করি।",
      },
      {
        en: "Hwa Tai is the group's colorants division. It was established in 1992 and joined Siam Pro Dyechem Group in 2008. Its published range includes reactive, disperse, acid and acrylic dyes, plus pigment emulsions.",
        bn: "Hwa Tai গ্রুপের কালার্যান্টস বিভাগ। প্রতিষ্ঠানটি ১৯৯২ সালে প্রতিষ্ঠিত হয় এবং ২০০৮ সালে Siam Pro Dyechem Group-এর অধীনে আসে। প্রকাশিত পণ্য তালিকায় রিয়েক্টিভ, ডিসপার্স, অ্যাসিড ও অ্যাক্রিলিক ডাই এবং পিগমেন্ট ইমালশন রয়েছে।",
      },
    ],
    highlights: [
      { title: { en: "Dyes & pigments", bn: "ডাই ও পিগমেন্ট" }, desc: { en: "Reactive, disperse, acid and acrylic dyes; pigment emulsions.", bn: "রিয়েক্টিভ, ডিসপার্স, অ্যাসিড ও অ্যাক্রিলিক ডাই; পিগমেন্ট ইমালশন।" } },
      { title: { en: "Textile auxiliaries", bn: "টেক্সটাইল অক্সিলিয়ারি" }, desc: { en: "Group portfolio includes pre-treatment, dyeing, printing and finishing agents.", bn: "গ্রুপের পণ্যে প্রি-ট্রিটমেন্ট, ডাইং, প্রিন্টিং ও ফিনিশিং এজেন্ট রয়েছে।" } },
      { title: { en: "Bangladesh office", bn: "বাংলাদেশ অফিস" }, desc: { en: "Hwa Tai Bangladesh office and warehouse are in Uttara, Dhaka.", bn: "Hwa Tai বাংলাদেশের অফিস ও গুদাম ঢাকার উত্তরা এলাকায়।" } },
    ],
  },
  companies: {
    heading: { en: "Company & group context", bn: "কোম্পানি ও গ্রুপ পরিচিতি" },
    subheading: { en: "Hwa Tai Industry is part of Siam Pro Dyechem Group.", bn: "Hwa Tai Industry, Siam Pro Dyechem Group-এর অংশ।" },
    identityLabels: {
      parent: { en: "PARENT GROUP", bn: "মূল গ্রুপ" },
      relationship: { en: "PART OF", bn: "এর অংশ" },
      company: { en: "GROUP COMPANY", bn: "গ্রুপ প্রতিষ্ঠান" },
    },
    additionalEntities: {
      en: "Other group entities listed on the Hwa Tai business card: Piriya Property Development Co., Ltd.; Progress Chemical Co., Ltd. (Taiwan); Siam Pro (Private) Limited (Pakistan).",
      bn: "Hwa Tai-এর বিজনেস কার্ডে উল্লেখিত আরও গ্রুপ প্রতিষ্ঠান: Piriya Property Development Co., Ltd.; Progress Chemical Co., Ltd. (Taiwan); Siam Pro (Private) Limited (Pakistan)।",
    },
    items: [
      {
        logo: "/images/logo/hwa-tai-logo.png",
        name: { en: "Hwa Tai Industry Co., Ltd.", bn: "হোয়া তাই ইন্ডাস্ট্রি কো., লিমিটেড" },
        role: { en: "Colorants division · est. 1992", bn: "কালার্যান্টস বিভাগ · প্রতিষ্ঠিত ১৯৯২" },
        desc: {
          en: "Established in 1992 and acquired by Siam Pro Dyechem Group in 2008. Its published range includes dyes and pigment emulsions.",
          bn: "১৯৯২ সালে প্রতিষ্ঠিত; ২০০৮ সালে Siam Pro Dyechem Group-এর অধীনে আসে। প্রকাশিত পণ্য তালিকায় ডাই ও পিগমেন্ট ইমালশন রয়েছে।",
        },
        location: { en: "Samut Prakan, Thailand", bn: "সমুত প্রাকান, থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/siampro-logo.png",
        name: { en: "Siam Pro (Thailand) Co., Ltd.", bn: "সিয়াম প্রো (থাইল্যান্ড) কো., লিমিটেড" },
        role: { en: "Textile auxiliaries · est. 1987", bn: "টেক্সটাইল অক্সিলিয়ারি · প্রতিষ্ঠিত ১৯৮৭" },
        desc: {
          en: "The group's published portfolio covers pre-treatment, dyeing, printing, finishing and washing agents. Its Samut Sakhon plant lists 25,000 metric tons annual capacity.",
          bn: "গ্রুপের প্রকাশিত পণ্য তালিকায় প্রি-ট্রিটমেন্ট, ডাইং, প্রিন্টিং, ফিনিশিং ও ওয়াশিং এজেন্ট রয়েছে। সমুত সাখোন প্ল্যান্টের ঘোষিত বার্ষিক উৎপাদনক্ষমতা ২৫,০০০ মেট্রিক টন।",
        },
        location: { en: "Samut Sakhon, Thailand", bn: "সমুত সাখোন, থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/siam-takam-logo.png",
        name: { en: "Siam Takamatsu Chemical Co., Ltd.", bn: "সিয়াম তাকামাতসু কেমিক্যাল কো., লিমিটেড" },
        role: { en: "Joint venture · est. 2002", bn: "যৌথ উদ্যোগ · প্রতিষ্ঠিত ২০০২" },
        desc: {
          en: "The group describes its portfolio as all-in-one detergents, dyeing auxiliaries and functional finishes.",
          bn: "গ্রুপের তথ্য অনুযায়ী, এর পণ্যের মধ্যে অল-ইন-ওয়ান ডিটারজেন্ট, ডাইং অক্সিলিয়ারি ও ফাংশনাল ফিনিশ রয়েছে।",
        },
        location: { en: "Thailand", bn: "থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/protex-logo.png",
        name: { en: "Protex Chemicals Co., Ltd.", bn: "প্রোটেক্স কেমিক্যালস কো., লিমিটেড" },
        role: { en: "Basic chemicals · est. 1991", bn: "বেসিক কেমিক্যালস · প্রতিষ্ঠিত ১৯৯১" },
        desc: {
          en: "The group says Protex focuses on imported basic chemicals and local supply for industrial customers in Thailand.",
          bn: "গ্রুপের তথ্য অনুযায়ী, Protex আমদানি করা বেসিক কেমিক্যালস এবং থাইল্যান্ডের শিল্পগ্রাহকদের স্থানীয় সরবরাহ নিয়ে কাজ করে।",
        },
        location: { en: "Thailand", bn: "থাইল্যান্ড" },
      },
      {
        logo: "/images/logo/hwa-tai-logo.png",
        name: { en: "Hwa Tai Industry Bangladesh", bn: "হোয়া তাই ইন্ডাস্ট্রি বাংলাদেশ" },
        role: { en: "Bangladesh office · since 2009", bn: "বাংলাদেশ অফিস · ২০০৯ সাল থেকে" },
        desc: {
          en: "The group identifies an office and warehouse in Uttara, with sales and technical staff serving Bangladesh customers.",
          bn: "গ্রুপের তথ্য অনুযায়ী, উত্তরা এলাকায় অফিস ও গুদাম রয়েছে; সেখানকার সেলস ও টেকনিক্যাল টিম বাংলাদেশি গ্রাহকদের সেবা দেয়।",
        },
        location: { en: "Uttara, Dhaka", bn: "উত্তরা, ঢাকা" },
      },
    ],
  },
  products: {
    heading: { en: "Group portfolio", bn: "গ্রুপের পণ্য তালিকা" },
    subheading: { en: "Published ranges across textile colour and processing.", bn: "টেক্সটাইল রং ও প্রসেসিংয়ের প্রকাশিত পণ্যসমূহ।" },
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
    heading: { en: "Technical Services", bn: "টেকনিক্যাল সেবা" },
    subheading: { en: "Support before, during and after production.", bn: "প্রোডাকশনের আগে, সময়ে ও পরে সহায়তা।" },
    items: [
      {
        title: { en: "On-Site Service", bn: "অন-সাইট সেবা" },
        code: "01",
        desc: {
          en: "Factory-level technical support for process trials, shade evaluation and production troubleshooting.",
          bn: "প্রক্রিয়া ট্রায়াল, শেড মূল্যায়ন ও উৎপাদন সমস্যার সমাধানে ফ্যাক্টরি-ভিত্তিক টেকনিক্যাল সহায়তা।",
        },
        points: [
          { en: "Lab-to-bulk matching", bn: "ল্যাব-টু-বাল্ক ম্যাচিং" },
          { en: "Dyeing & printing trials", bn: "ডাইং ও প্রিন্টিং ট্রায়াল" },
          { en: "Process troubleshooting", bn: "প্রসেস ট্রাবলশুটিং" },
        ],
      },
      {
        title: { en: "In-House Laboratory", bn: "ইন-হাউস ল্যাব" },
        code: "02",
        desc: {
          en: "Application work for quality, compatibility and reproducibility of textile chemicals and dyes.",
          bn: "টেক্সটাইল কেমিক্যালস ও ডাইয়ের গুণগত মান, সামঞ্জস্যতা ও পুনরুৎপাদনযোগ্যতার জন্য অ্যাপ্লিকেশন সাপোর্ট।",
        },
        points: [
          { en: "Fastness evaluation", bn: "ফাস্টনেস মূল্যায়ন" },
          { en: "Product compatibility", bn: "পণ্য সামঞ্জস্যতা" },
          { en: "Shade & recipe study", bn: "শেড ও রেসিপি স্টাডি" },
        ],
      },
      {
        title: { en: "Online Support", bn: "অনলাইন সহায়তা" },
        code: "03",
        desc: {
          en: "Responsive remote support for enquiries, documentation and repeatable customer service.",
          bn: "প্রশ্ন, ডকুমেন্টেশন ও নির্ভরযোগ্য কাস্টমার সেবার জন্য দ্রুত রিমোট সাপোর্ট।",
        },
        points: [
          { en: "Technical discussion", bn: "টেকনিক্যাল আলোচনা" },
          { en: "Product information", bn: "পণ্যের তথ্য" },
          { en: "Documentation support", bn: "ডকুমেন্টেশন সহায়তা" },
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
        lines: [
          { en: "Rahman Garden, House 3 (2nd floor)", bn: "রহমান গার্ডেন, বাড়ি ৩ (২য় তলা)" },
          { en: "Road 7, Sector 4, Uttara", bn: "রোড ৭, সেক্টর ৪, উত্তরা" },
          { en: "Dhaka 1230, Bangladesh", bn: "ঢাকা ১২৩০, বাংলাদেশ" },
        ],
      },
      {
        title: { en: "Thailand HQ / Factory", bn: "থাইল্যান্ড প্রধান কার্যালয় / কারখানা" },
        lines: [
          { en: "3056 Moo 9, Soi Santikam", bn: "৩০৫৬ মোও ৯, সোই সান্তিকাম" },
          { en: "Sukhumvit 109 Road, North Samrong", bn: "সুখুমভিট ১০৯ রোড, নর্থ সামরং" },
          { en: "Samut Prakan 10270, Thailand", bn: "সমুত প্রাকান ১০২৭০, থাইল্যান্ড" },
        ],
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
