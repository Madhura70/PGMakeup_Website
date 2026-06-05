export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isGuessedPrice: boolean; // Flags that the price is a placeholder
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  quote: string;
  source: "Instagram" | "Client Review";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const siteContent = {
  // Bio/About Section Content
  about: {
    title: "About Priyanka Ghule",
    subtitle: "Creating timeless elegance through makeup and hair artistry.",
    description: "As a professional Makeup & Hair Artist based in Pune, Priyanka Ghule specializes in bespoke bridal, engagement, and glam transformations. With a passion for enhancing natural features, we craft unique looks tailored to your style, ensuring you feel confident and radiant on your special day.",
    experience: "Open for 2026 bookings in Pune and travel-ready across India.",
  },

  // Services offered - GUESSED PRICES ARE FLAGGED FOR OWNER TO UPDATE
  services: [
    {
      id: "bridal-makeup",
      name: "Bridal Makeup & Hair Package",
      price: "₹15,000",
      description: "A comprehensive signature bridal transformation designed to look stunning in person and flawless in photos.",
      features: [
        "Premium HD Makeup application",
        "Bridal Hair styling & hair accessory placement",
        "Saree draping or dupatta setting",
        "Skin preparation and lash application",
        "Travel to your venue in Pune included"
      ],
      isGuessedPrice: true // FLAG: Owner needs to confirm this
    },
    {
      id: "engagement-makeup",
      name: "Engagement & Pre-Wedding Look",
      price: "₹10,000",
      description: "An elegant, glowing look perfect for your engagement ceremony or pre-wedding photo sessions.",
      features: [
        "Professional HD Makeup",
        "Elegant Hair styling (braids, curls, or updos)",
        "Dupatta setting & draping",
        "Premium false lashes",
        "Luminous finish that lasts for hours"
      ],
      isGuessedPrice: true // FLAG: Owner needs to confirm this
    },
    {
      id: "soft-glam",
      name: "Soft Glam & Party Makeup",
      price: "₹5,000",
      description: "A refined, subtle makeup look that emphasizes natural beauty for party guests, bridesmaids, or special occasions.",
      features: [
        "Soft glow or matte makeup finish",
        "Simple hair styling (straight, soft curls, or blowout)",
        "Eyelash application included",
        "Durable, lightweight products"
      ],
      isGuessedPrice: true // FLAG: Owner needs to confirm this
    },
    {
      id: "hair-styling",
      name: "Signature Hair Artistry",
      price: "₹3,500",
      description: "Standalone professional hair styling including braids, bun styling, or half-up hairstyles for weddings and receptions.",
      features: [
        "Deep volume hair blowout",
        "Hairstyle of your choice (traditional braids, messy braid, or sleek updos)",
        "Hair extensions setting (if provided)",
        "Long-lasting hairspray holds"
      ],
      isGuessedPrice: true // FLAG: Owner needs to confirm this
    }
  ] as ServiceItem[],

  // Client Testimonials
  testimonials: [
    {
      id: "review-1",
      clientName: "Mansi Ghule",
      role: "Bridesmaid",
      quote: "Absolutely loved the soft glam look Priyanka created for me. It was so elegant and natural. I received so many compliments throughout the wedding evening.",
      source: "Instagram"
    },
    {
      id: "review-2",
      clientName: "Payal Tupe",
      role: "Bridal Hair Client",
      quote: "The hair styling was amazing. The messy braid Priyanka did looked perfect and stayed intact all day long. Highly recommended for hair artistry.",
      source: "Instagram"
    },
    {
      id: "review-3",
      clientName: "Shloka Modak",
      role: "Engagement Client",
      quote: "Priyanka is incredibly skilled and professional. She listens to what you want and delivers a flawless result. My engagement makeup was dream-like.",
      source: "Client Review"
    }
  ] as TestimonialItem[],

  // Frequently Asked Questions
  faqs: [
    {
      id: "faq-1",
      question: "Do you travel to venues for bridal bookings?",
      answer: "Yes, we travel directly to your venue or home for bridal bookings. Travel within Pune is covered, and we are also open to travel across Maharashtra and other states for destination weddings (travel and accommodation charges apply)."
    },
    {
      id: "faq-2",
      question: "Do you offer makeup trials before the wedding?",
      answer: "Yes, bridal makeup trials are available upon request. Trials are conducted at our Pune studio and allow us to collaborate on your dream bridal look ahead of your big day."
    },
    {
      id: "faq-3",
      question: "How do I secure my wedding date bookings?",
      answer: "Since we limit our bookings to ensure personalized attention for every bride, dates are secured only after a 30% advance deposit is received. We are currently booking for the 2026 wedding season."
    },
    {
      id: "faq-4",
      question: "What makeup products do you use?",
      answer: "We use only high-end, premium cosmetics (such as MAC, Estée Lauder, NARS, Huda Beauty, and Charlotte Tilbury) to ensure your makeup is lightweight, skin-friendly, and lasts flawlessly for hours."
    }
  ] as FaqItem[]
};
