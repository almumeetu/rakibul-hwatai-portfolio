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
    fullName: LocalizedText;
  };
  employer: {
    logo: string;
    name: LocalizedText;
    label: LocalizedText;
    badgePrefix: LocalizedText;
    location: LocalizedText;
  };
  hero: {
    name: LocalizedText;
    role: LocalizedText;
    tagline: LocalizedText;
    intro: LocalizedText;
    portraitNoteTitle: LocalizedText;
    portraitNoteText: LocalizedText;
    portraitIndex: string;
    location: LocalizedText;
    ctaPrimary: LocalizedText;
    ctaSecondary: LocalizedText;
    stats: { value: string; label: LocalizedText }[];
  };
  about: {
    heading: LocalizedText;
    subheading: LocalizedText;
    paragraphs: LocalizedText[];
    profileFacts: { label: LocalizedText; value: LocalizedText }[];
    highlights: { title: LocalizedText; desc: LocalizedText }[];
  };
  expertise: {
    heading: LocalizedText;
    subheading: LocalizedText;
    tags: string[];
    snapshot: {
      leftLabel: LocalizedText;
      leftValue: LocalizedText;
      leftMeta: LocalizedText;
      connector: LocalizedText;
      rightLabel: LocalizedText;
      rightValue: LocalizedText;
      rightMeta: LocalizedText;
    };
    note: LocalizedText;
    items: {
      tag: string;
      title: LocalizedText;
      role: LocalizedText;
      desc: LocalizedText;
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
    baseCard: {
      title: LocalizedText;
      region: LocalizedText;
      lines: LocalizedText[];
      mapQuery: string;
    };
    enquiryCard: {
      title: LocalizedText;
      region: LocalizedText;
      desc: LocalizedText;
      availability: LocalizedText;
      responseNote: LocalizedText;
      note: LocalizedText;
    };
    mobileLabel: LocalizedText;
    emailLabel: LocalizedText;
    locationLabel: LocalizedText;
    affiliationLabel: LocalizedText;
    mobile: string;
    email: string;
    locationValue: LocalizedText;
    affiliationValue: LocalizedText;
    cta: LocalizedText;
  };
  footer: {
    tagline: LocalizedText;
    rights: LocalizedText;
    backToTop: LocalizedText;
  };
  nav: {
    about: LocalizedText;
    expertise: LocalizedText;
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
    monogram: "RI",
    monogramSub: "MD. RAKIBUL ISLAM",
    fullName: { en: "Md. Rakibul Islam", bn: "মোঃ রাকিবুল ইসলাম" },
  },
  employer: {
    logo: "/images/logo/hwa-tai-mark.svg",
    name: { en: "Hwa Tai Industry", bn: "হোয়া তাই ইন্ডাস্ট্রি" },
    label: { en: "Current Employer", bn: "বর্তমান প্রতিষ্ঠান" },
    badgePrefix: { en: "Employee at", bn: "কর্মরত প্রতিষ্ঠান:" },
    location: { en: "Bangladesh", bn: "বাংলাদেশ" },
  },
  hero: {
    name: { en: "Md. Rakibul Islam", bn: "মোঃ রাকিবুল ইসলাম" },
    role: {
      en: "Manager — Sales & Business Development",
      bn: "ম্যানেজার — সেলস ও বিজনেস ডেভেলপমেন্ট",
    },
    tagline: {
      en: "Connecting Bangladesh’s textile mills with the right dyes, auxiliaries, and dependable follow-through.",
      bn: "বাংলাদেশের টেক্সটাইল মিলগুলোর জন্য সঠিক ডাই, অক্সিলিয়ারি ও নির্ভরযোগ্য সহায়তা পৌঁছে দিতে কাজ করি।",
    },
    intro: {
      en: "With 10+ years in textile chemical sales and business development, I partner with mills, garment manufacturers, and wet-processing teams on product guidance, commercial coordination, and technical follow-up. Currently serving as Manager — Sales & Business Development at Hwa Tai Industry (Bangladesh).",
      bn: "টেক্সটাইল কেমিক্যাল সেলস ও বিজনেস ডেভেলপমেন্টে ১০ বছরেরও বেশি অভিজ্ঞতা নিয়ে আমি মিল, পোশাক প্রস্তুতকারক ও ওয়েট-প্রসেসিং টিমের সঙ্গে পণ্য পরামর্শ, বাণিজ্যিক সমন্বয় ও টেকনিক্যাল ফলো-আপ নিয়ে কাজ করি। বর্তমানে Hwa Tai Industry (বাংলাদেশ)-এ কর্মরত।",
    },
    portraitNoteTitle: { en: "Md. Rakibul Islam", bn: "মোঃ রাকিবুল ইসলাম" },
    portraitNoteText: { en: "Sales & Business Development", bn: "সেলস ও বিজনেস ডেভেলপমেন্ট" },
    portraitIndex: "TEXTILES · SALES · BD",
    location: { en: "Based in Uttara, Dhaka · Bangladesh", bn: "অবস্থান: উত্তরা, ঢাকা · বাংলাদেশ" },
    ctaPrimary: { en: "How I Help", bn: "আমি যেভাবে সহায়তা করি" },
    ctaSecondary: { en: "Contact Me", bn: "যোগাযোগ করুন" },
    stats: [
      { value: "10+", label: { en: "Years in sales & BD", bn: "সেলস ও বিডি অভিজ্ঞতা" } },
      { value: "4", label: { en: "Product segments", bn: "পণ্যের বিভাগ" } },
      { value: "6+", label: { en: "Standards familiar with", bn: "পরিচিত স্ট্যান্ডার্ড" } },
      { value: "BD", label: { en: "Nationwide mill support", bn: "সারা দেশে মিল সহায়তা" } },
    ],
  },
  about: {
    heading: { en: "About Me", bn: "আমার সম্পর্কে" },
    subheading: {
      en: "Practical commercial leadership for Bangladesh’s wet-processing and apparel sector.",
      bn: "বাংলাদেশের ওয়েট-প্রসেসিং ও পোশাক শিল্পের জন্য কার্যকর বাণিজ্যিক নেতৃত্ব।",
    },
    paragraphs: [
      {
        en: "I’m Md. Rakibul Islam, a Sales & Business Development professional with more than a decade of hands-on experience in Bangladesh’s textile dyes and chemicals market. I focus on building long-term, trust-based relationships with factory owners, merchandisers, dyeing masters, and procurement teams.",
        bn: "আমি মোঃ রাকিবুল ইসলাম, বাংলাদেশের টেক্সটাইল ডাই ও কেমিক্যাল বাজারে এক দশকেরও বেশি অভিজ্ঞতাসম্পন্ন একজন সেলস ও বিজনেস ডেভেলপমেন্ট পেশাজীবী। ফ্যাক্টরি মালিক, মার্চেন্ডাইজার, ডাইং মাস্টার ও প্রকিউরমেন্ট টিমের সঙ্গে দীর্ঘমেয়াদি ও আস্থার সম্পর্ক গড়ে তোলাই আমার মূল লক্ষ্য।",
      },
      {
        en: "My work sits between commercial clarity and factory-floor reality — from understanding shade, substrate, and cost targets to coordinating lab trials, documentation, and timely after-sales support alongside technical specialists. This site is my personal portfolio reflecting my individual experience and approach.",
        bn: "আমার কাজ বাণিজ্যিক স্বচ্ছতা এবং ফ্যাক্টরির বাস্তব চাহিদার সেতুবন্ধন হিসেবে কাজ করে — শেড, ফ্যাব্রিক ও খরচের লক্ষ্য বোঝা থেকে শুরু করে ল্যাব ট্রায়াল, ডকুমেন্টেশন ও বিক্রয়-পরবর্তী সহায়তায় টেকনিক্যাল টিমের সঙ্গে সমন্বয় পর্যন্ত। এটি আমার ব্যক্তিগত পোর্টফোলিও।",
      },
    ],
    profileFacts: [
      { label: { en: "Current Role", bn: "বর্তমান পদবি" }, value: { en: "Manager — Sales & BD", bn: "ম্যানেজার — সেলস ও বিডি" } },
      { label: { en: "Industry", bn: "শিল্পখাত" }, value: { en: "Textile Dyes & Auxiliaries", bn: "টেক্সটাইল ডাই ও অক্সিলিয়ারি" } },
      { label: { en: "Experience", bn: "অভিজ্ঞতা" }, value: { en: "10+ Years (Bangladesh)", bn: "১০+ বছর (বাংলাদেশ)" } },
      { label: { en: "Base", bn: "কর্মস্থল" }, value: { en: "Uttara, Dhaka", bn: "উত্তরা, ঢাকা" } },
    ],
    highlights: [
      {
        title: { en: "Commercial & account leadership", bn: "বাণিজ্যিক ও অ্যাকাউন্ট নেতৃত্ব" },
        desc: {
          en: "Key account development, enquiry handling, quotation clarity, and disciplined follow-up.",
          bn: "কী অ্যাকাউন্ট উন্নয়ন, চাহিদা ব্যবস্থাপনা, কোটেশন স্বচ্ছতা এবং নিয়মিত ফলো-আপ।",
        },
      },
      {
        title: { en: "Wet-processing & mill network", bn: "ওয়েট-প্রসেসিং ও মিল নেটওয়ার্ক" },
        desc: {
          en: "Direct collaboration with knit, woven, dyeing, printing, finishing, and washing units across Bangladesh.",
          bn: "বাংলাদেশের নিট, ওভেন, ডাইং, প্রিন্টিং, ফিনিশিং ও ওয়াশিং ইউনিটের সঙ্গে সরাসরি কাজ।",
        },
      },
      {
        title: { en: "Technical–commercial bridge", bn: "টেকনিক্যাল ও বাণিজ্যিক সমন্বয়" },
        desc: {
          en: "Translating production requirements into practical product recommendations and coordinated trials.",
          bn: "উৎপাদনের প্রয়োজনকে কার্যকর পণ্য পরামর্শ ও সমন্বিত ট্রায়ালে রূপান্তর করা।",
        },
      },
    ],
  },
  expertise: {
    heading: { en: "Industry Focus", bn: "কাজের ক্ষেত্র" },
    subheading: {
      en: "The textile sectors and commercial workflows I support every day.",
      bn: "যেসব টেক্সটাইল খাত ও বাণিজ্যিক প্রক্রিয়ায় আমি নিয়মিত কাজ করি।",
    },
    tags: ["DYEING", "PRINTING", "FINISHING", "WASHING"],
    snapshot: {
      leftLabel: { en: "PRIMARY FOCUS", bn: "প্রধান ক্ষেত্র" },
      leftValue: { en: "Bangladesh Textile Sector", bn: "বাংলাদেশের টেক্সটাইল খাত" },
      leftMeta: { en: "Mills · Garment Units · Laundries", bn: "মিল · গার্মেন্টস ইউনিট · লন্ড্রি" },
      connector: { en: "ROLE", bn: "দায়িত্ব" },
      rightLabel: { en: "CURRENT POSITION", bn: "বর্তমান অবস্থান" },
      rightValue: { en: "Manager — Sales & BD", bn: "ম্যানেজার — সেলস ও বিডি" },
      rightMeta: { en: "Hwa Tai Industry · Uttara, Dhaka", bn: "Hwa Tai Industry · উত্তরা, ঢাকা" },
    },
    note: {
      en: "Note: This is a personal professional portfolio representing my individual experience and capabilities. Official company policies, product specifications, and commercial documentation are issued strictly through authorized corporate channels.",
      bn: "দ্রষ্টব্য: এটি আমার ব্যক্তিগত পেশাগত পোর্টফোলিও। প্রতিষ্ঠানের আনুষ্ঠানিক নীতিমালা, পণ্যের স্পেসিফিকেশন ও বাণিজ্যিক নথিপত্র কেবল অনুমোদিত প্রাতিষ্ঠানিক মাধ্যমেই প্রদান করা হয়।",
    },
    items: [
      {
        tag: "Knit & Woven",
        title: { en: "Dyeing Mills & Coloration", bn: "ডাইং মিল ও কালারেশন" },
        role: { en: "Core sector · Bangladesh", bn: "মূল খাত · বাংলাদেশ" },
        desc: {
          en: "Supporting cotton, polyester, nylon, wool, and blended fabric units with reliable dye selection, shade alignment, and repeat-order coordination.",
          bn: "কটন, পলিয়েস্টার, নাইলন, উল ও ব্লেন্ডেড ফ্যাব্রিক ইউনিটে নির্ভরযোগ্য ডাই নির্বাচন, শেড ম্যাচিং ও রিপিট-অর্ডার সমন্বয়।",
        },
      },
      {
        tag: "Process Stability",
        title: { en: "Pre-Treatment & Wet Processing", bn: "প্রি-ট্রিটমেন্ট ও ওয়েট প্রসেসিং" },
        role: { en: "Auxiliaries · Process support", bn: "অক্সিলিয়ারি · প্রসেস সহায়তা" },
        desc: {
          en: "Guiding enquiries across scouring, bleaching, leveling, dispersing, and bath-management auxiliaries built for consistent bulk runs.",
          bn: "স্কারিং, ব্লিচিং, লেভেলিং ও ডিসপার্সিং অক্সিলিয়ারির চাহিদা ব্যবস্থাপনা, যাতে বাল্ক উৎপাদনে ধারাবাহিক মান বজায় থাকে।",
        },
      },
      {
        tag: "Surface & Handfeel",
        title: { en: "Printing & Finishing Units", bn: "প্রিন্টিং ও ফিনিশিং ইউনিট" },
        role: { en: "Functional outcomes", bn: "ফাংশনাল আউটকাম" },
        desc: {
          en: "Working with printing and finishing floors on pigment emulsions, softeners, and functional finishes aligned with buyer expectations.",
          bn: "বায়ারের চাহিদা অনুযায়ী পিগমেন্ট ইমালশন, সফটেনার ও ফাংশনাল ফিনিশ নিয়ে প্রিন্টিং ও ফিনিশিং ইউনিটের সঙ্গে কাজ।",
        },
      },
      {
        tag: "RMG Laundries",
        title: { en: "Garment Washing & Care", bn: "গার্মেন্টস ওয়াশিং ও কেয়ার" },
        role: { en: "Denim & apparel care", bn: "ডেনিম ও অ্যাপারেল কেয়ার" },
        desc: {
          en: "Assisting garment laundries and washing teams with enzymes, specialty washing agents, and dependable after-sales coordination.",
          bn: "এনজাইম, বিশেষ ওয়াশিং এজেন্ট ও নির্ভরযোগ্য বিক্রয়-পরবর্তী সমন্বয়ের মাধ্যমে গার্মেন্টস লন্ড্রি ও ওয়াশিং টিমকে সহায়তা।",
        },
      },
      {
        tag: "Lab-to-Bulk",
        title: { en: "Technical Trial Coordination", bn: "টেকনিক্যাল ট্রায়াল সমন্বয়" },
        role: { en: "Cross-team liaison", bn: "আন্তঃটিম সমন্বয়" },
        desc: {
          en: "Connecting production teams with application specialists for shade evaluation, recipe refinement, and troubleshooting on the floor.",
          bn: "শেড মূল্যায়ন, রেসিপি পরিমার্জন ও উৎপাদন সমস্যার সমাধানে প্রোডাকশন টিমকে অ্যাপ্লিকেশন বিশেষজ্ঞদের সঙ্গে যুক্ত করা।",
        },
      },
      {
        tag: "Client Success",
        title: { en: "Account & Supply Follow-up", bn: "অ্যাকাউন্ট ও সরবরাহ ফলো-আপ" },
        role: { en: "Long-term partnerships", bn: "দীর্ঘমেয়াদি অংশীদারিত্ব" },
        desc: {
          en: "Maintaining clear communication on enquiries, quotations, compliance documents, and post-delivery support across growing accounts.",
          bn: "চাহিদা, কোটেশন, কমপ্লায়েন্স ডকুমেন্ট এবং ডেলিভারি-পরবর্তী সহায়তায় স্বচ্ছ ও নিয়মিত যোগাযোগ বজায় রাখা।",
        },
      },
    ],
  },
  products: {
    heading: { en: "Product Categories", bn: "পণ্যের বিভাগ" },
    subheading: {
      en: "Textile dyes and chemical categories I handle in my day-to-day work.",
      bn: "দৈনন্দিন কাজে যেসব টেক্সটাইল ডাই ও কেমিক্যাল বিভাগ নিয়ে কাজ করি।",
    },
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
          { en: "Industrial raw chemicals", bn: "শিল্পে ব্যবহৃত বেসিক কাঁচামাল কেমিক্যালস" },
          { en: "Grade & specification alignment", bn: "গ্রেড ও স্পেসিফিকেশন সমন্বয়" },
          { en: "Commercial supply coordination", bn: "বাণিজ্যিক সরবরাহ সমন্বয়" },
        ],
      },
      {
        title: { en: "Textile care", bn: "টেক্সটাইল কেয়ার" },
        items: [
          { en: "Laundry chemicals", bn: "লন্ড্রি কেমিক্যালস" },
          { en: "Chemical dispensing systems", bn: "কেমিক্যাল ডিসপেন্সিং সিস্টেম" },
          { en: "After-sales support", bn: "বিক্রয়-পরবর্তী সহায়তা" },
        ],
      },
    ],
  },
  services: {
    heading: { en: "How I support clients", bn: "যেভাবে ক্লায়েন্টদের সহায়তা করি" },
    subheading: {
      en: "From initial product enquiries to technical coordination on the factory floor.",
      bn: "পণ্যের প্রাথমিক খোঁজ থেকে ফ্যাক্টরিতে টেকনিক্যাল সমন্বয় পর্যন্ত।",
    },
    items: [
      {
        title: { en: "Sales & Product Guidance", bn: "সেলস ও পণ্য পরামর্শ" },
        code: "01",
        desc: {
          en: "I help clients evaluate suitable dyes and auxiliaries for their fabric and process targets, keeping enquiries, quotations, and follow-up moving smoothly.",
          bn: "ফ্যাব্রিক ও প্রসেস অনুযায়ী উপযুক্ত ডাই ও অক্সিলিয়ারি বাছাই করতে সহায়তা করি এবং চাহিদা, কোটেশন ও ফলো-আপ এগিয়ে নিই।",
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
          en: "I connect production teams with technical specialists for lab trials, shade evaluation, and practical troubleshooting during bulk production.",
          bn: "ল্যাব ট্রায়াল, শেড মূল্যায়ন ও বাল্ক উৎপাদনের সমস্যার সমাধানে প্রোডাকশন টিমকে টেকনিক্যাল বিশেষজ্ঞদের সঙ্গে যুক্ত করি।",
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
          en: "I stay responsive beyond the order with clear documentation, timely product updates, and dependable after-sales communication.",
          bn: "স্পষ্ট ডকুমেন্টেশন, সময়মতো পণ্যের আপডেট ও নির্ভরযোগ্য বিক্রয়-পরবর্তী যোগাযোগের মাধ্যমে অর্ডারের পরও পাশে থাকি।",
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
    heading: { en: "Standards & Compliance", bn: "স্ট্যান্ডার্ড ও কমপ্লায়েন্স" },
    subheading: {
      en: "Global textile compliance frameworks I work around when supporting export mills.",
      bn: "রপ্তানিমুখী মিলগুলোকে সহায়তার ক্ষেত্রে যেসব আন্তর্জাতিক কমপ্লায়েন্স ফ্রেমওয়ার্ক নিয়ে কাজ করি।",
    },
    items: [
      {
        name: "ISO 14001:2015",
        desc: {
          en: "Familiarity with environmental management documentation supporting responsible manufacturing and mill audits.",
          bn: "দায়িত্বশীল উৎপাদন ও মিল অডিটে সহায়ক পরিবেশ ব্যবস্থাপনা ডকুমেন্টেশন সম্পর্কে ধারণা।",
        },
      },
      {
        name: "Carbon Footprint (CFO)",
        desc: {
          en: "Awareness of organizational carbon-footprint reporting increasingly requested by sustainability-focused buyers.",
          bn: "টেকসই উৎপাদনমুখী বায়ারদের চাহিদানুযায়ী কার্বন ফুটপ্রিন্ট রিপোর্টিং সম্পর্কে সচেতনতা।",
        },
      },
      {
        name: "bluesign®",
        desc: {
          en: "Working knowledge of bluesign®-aligned chemical input standards for safer, cleaner textile production.",
          bn: "নিরাপদ ও পরিচ্ছন্ন টেক্সটাইল উৎপাদনে bluesign®-সম্মত কেমিক্যাল মানদণ্ডের ব্যবহারিক জ্ঞান।",
        },
      },
      {
        name: "OEKO-TEX®",
        desc: {
          en: "Understanding of OEKO-TEX® product-safety documentation commonly required by global apparel brands.",
          bn: "আন্তর্জাতিক পোশাক ব্র্যান্ডগুলোর জন্য প্রয়োজনীয় OEKO-TEX® নিরাপত্তা ডকুমেন্টেশন সম্পর্কে ধারণা।",
        },
      },
      {
        name: "GOTS",
        desc: {
          en: "Familiarity with GOTS compliance criteria for approved chemical inputs in organic textile processing.",
          bn: "অর্গানিক টেক্সটাইল প্রসেসিংয়ে অনুমোদিত কেমিক্যাল ইনপুটের জন্য GOTS মানদণ্ড সম্পর্কে পরিচিতি।",
        },
      },
      {
        name: "ZDHC",
        desc: {
          en: "Awareness of ZDHC MRSL and wastewater conformance expectations across modern wet-processing units.",
          bn: "আধুনিক ওয়েট-প্রসেসিং ইউনিটে ZDHC MRSL ও বর্জ্যপানি মানদণ্ড সম্পর্কে সচেতনতা।",
        },
      },
    ],
  },
  contact: {
    heading: { en: "Get In Touch", bn: "যোগাযোগ করুন" },
    subheading: {
      en: "Reach out directly for textile chemical enquiries, consultations, or meetings.",
      bn: "টেক্সটাইল কেমিক্যাল বিষয়ক প্রশ্ন, পরামর্শ বা সাক্ষাতের জন্য সরাসরি যোগাযোগ করুন।",
    },
    baseCard: {
      title: { en: "Based in Uttara, Dhaka", bn: "কর্মস্থল: উত্তরা, ঢাকা" },
      region: { en: "Bangladesh · Primary Base", bn: "বাংলাদেশ · মূল অবস্থান" },
      lines: [
        { en: "Sector 4, Uttara", bn: "সেক্টর ৪, উত্তরা" },
        { en: "Dhaka 1230, Bangladesh", bn: "ঢাকা ১২৩০, বাংলাদেশ" },
      ],
      mapQuery: "Sector 4, Uttara, Dhaka 1230, Bangladesh",
    },
    enquiryCard: {
      title: { en: "Direct Business Enquiries", bn: "সরাসরি ব্যবসায়িক যোগাযোগ" },
      region: { en: "Availability · GMT+6", bn: "সময়সূচি · GMT+6" },
      desc: {
        en: "Available for product discussions, trial coordination, and in-person visits at textile mills across Dhaka, Gazipur, Narayanganj, and surrounding industrial belts.",
        bn: "ঢাকা, গাজীপুর, নারায়ণগঞ্জ ও আশপাশের শিল্পাঞ্চলের টেক্সটাইল মিলগুলোতে পণ্য আলোচনা, ট্রায়াল সমন্বয় ও সরাসরি সাক্ষাতের জন্য যোগাযোগ করতে পারেন।",
      },
      availability: { en: "Sunday – Thursday · 9:00 AM – 6:00 PM", bn: "রবিবার – বৃহস্পতিবার · সকাল ৯টা – সন্ধ্যা ৬টা" },
      responseNote: { en: "Direct phone, WhatsApp, or email response", bn: "ফোন, হোয়াটসঅ্যাপ বা ইমেইলে সরাসরি উত্তর" },
      note: {
        en: "Formal quotations, purchase orders, and company-level documentation are issued strictly through official corporate channels.",
        bn: "আনুষ্ঠানিক কোটেশন, পারচেজ অর্ডার ও প্রাতিষ্ঠানিক নথিপত্র কেবল অফিশিয়াল কোম্পানির মাধ্যমেই ইস্যু করা হয়।",
      },
    },
    mobileLabel: { en: "Phone / WhatsApp", bn: "ফোন / হোয়াটসঅ্যাপ" },
    emailLabel: { en: "Work Email", bn: "অফিশিয়াল ইমেইল" },
    locationLabel: { en: "Location", bn: "অবস্থান" },
    affiliationLabel: { en: "Current Employer", bn: "বর্তমান প্রতিষ্ঠান" },
    mobile: "+8801711-836484",
    email: "rakibul@hwa-tai.com",
    locationValue: { en: "Uttara, Dhaka 1230, Bangladesh", bn: "উত্তরা, ঢাকা ১২৩০, বাংলাদেশ" },
    affiliationValue: { en: "Hwa Tai Industry (Bangladesh)", bn: "Hwa Tai Industry (বাংলাদেশ)" },
    cta: { en: "Email Rakib", bn: "ইমেইল করুন" },
  },
  footer: {
    tagline: {
      en: "Md. Rakibul Islam · Sales & Business Development",
      bn: "মোঃ রাকিবুল ইসলাম · সেলস ও বিজনেস ডেভেলপমেন্ট",
    },
    rights: {
      en: "© 2026 Md. Rakibul Islam · Personal portfolio",
      bn: "© ২০২৬ মোঃ রাকিবুল ইসলাম · ব্যক্তিগত পোর্টফোলিও",
    },
    backToTop: { en: "Back to top", bn: "উপরে ফিরে যান" },
  },
  nav: {
    about: { en: "About", bn: "আমার সম্পর্কে" },
    expertise: { en: "Focus", bn: "কাজের ক্ষেত্র" },
    products: { en: "Products", bn: "পণ্য" },
    services: { en: "Services", bn: "সেবা" },
    certifications: { en: "Standards", bn: "স্ট্যান্ডার্ড" },
    contact: { en: "Contact", bn: "যোগাযোগ" },
  },
};
