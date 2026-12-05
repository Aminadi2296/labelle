// Contenido de las páginas de detalle. Todo es editable: ajusta textos con el cliente aquí.
export type ServicePage = {
  slug: string;
  name: string;
  summary: string;
  price?: string;
  image: string; // public/services/<slug>.webp
  video?: string; // public/services/<slug>.mp4
  category: string; // ancla en /services
  treatments: string[];
  duration?: string;
  note?: string; // promoción o aviso destacado
  highlights?: { title: string; text: string }[];
  highlightsTitle?: string;
  faqs?: { q: string; a: string }[];
};

// Orden = el de la lista "Most popular services" de su web actual
export const servicePages: ServicePage[] = [
  {
    slug: "botox",
    name: "Botox®",
    summary: "Smooth fine lines with natural-looking results from a treatment plan customized to your face.",
    price: "$10 per unit",
    image: "/services/botox.webp",
    category: "injectables",
    note: "Botox® specials: 40 units $299 · 50 units $350 · 60 units $399. Dysport® $5/unit. Get a free facial when you spend $399.",
    treatments: ["Botox®", "Xeomin", "Dysport", "Male Botox®"],
  },
  {
    slug: "geneo-facial",
    name: "Geneo facial",
    summary: "Exfoliate, oxygenate and nourish for an instant glow, with no downtime to plan around.",
    price: "$199",
    image: "/services/hydrafacial.webp",
    category: "facials",
    treatments: ["Geneo facial", "Medical facial"],
  },
  {
    slug: "plastic-surgery",
    name: "Plastic surgery",
    summary: "Board-certified plastic surgeons, from minimally invasive treatments to full aesthetic surgery, in a safe and caring environment.",
    image: "/services/plastic-surgery.webp",
    category: "plastic-surgery",
    treatments: ["Face lift", "Mini facelift (face & neck)", "Eyes", "Nose", "Ears", "Bichectomy", "Liposuction", "Tummy tuck", "Breast augmentation", "Breast reduction", "Breast lift", "Brachioplasty", "BBL", "Mommy makeover"],
  },
  {
    slug: "rf-microneedling",
    name: "RF Microneedling",
    summary: "Tighter, smoother and glowing skin with Fractional RF Microneedling, with optional Exosomes, Vamp Booster, or PRP Plasma.",
    price: "$299",
    image: "/services/rf-microneedling.webp",
    category: "facials",
    treatments: [
      "Fractional RF Microneedling ($299)",
      "Add Exosomes ($399)",
      "Add Vamp Booster ($499)",
      "Add PRP Plasma ($499)",
      "Body microneedling",
    ],
  },
  {
    slug: "lip-fillers",
    name: "Lip fillers",
    summary: "Fuller, more defined lips with premium fillers, designed to suit your features.",
    price: "0.5 cc $299 · Full syringe $499",
    image: "/services/lip-fillers.webp",
    category: "fillers",
    treatments: ["Lip filler", "Juvederm", "Restylane", "Versa filler", "Radiesse filler"],
  },
  {
    slug: "sculptra",
    name: "Sculptra®",
    summary: "A premium injectable to restore volume and refine your features, customized to your face.",
    price: "1 vial (8 cc) $699 · 2 vials (16 cc) $999",
    image: "/services/sculptra.jpg",
    category: "injectables",
    note: "Get a FREE Fractional RF Microneedling session when you spend 2 vials of Sculptra®.",
    treatments: ["Sculptra®"],
  },
  {
    slug: "ipl-laser",
    name: "IPL Laser",
    summary: "Precise laser technology for skin rejuvenation and hyperpigmentation, always after a consultation.",
    price: "$199",
    image: "/services/ipl-laser.webp",
    video: "/services/ipl-laser.mp4",
    category: "laser",
    note: "Laser treatments (Carbon, IPL, CO2, Endolaser) are available at California locations only.",
    treatments: ["IPL photofacial", "IPL laser treatments", "Skin rejuvenation", "Hyperpigmentation"],
  },
  {
    // En su web actual este enlace apunta a la página de Endolift
    slug: "laserlift",
    name: "Laserlift",
    summary: "A minimally invasive body treatment, planned after a detailed consultation to fit your goals.",
    image: "/services/laserlift.webp",
    video: "/services/laserlift.mp4",
    category: "body",
    treatments: ["Endolift"],
  },
  {
    slug: "iv-drip",
    name: "IV Drip",
    summary: "Boost your hydration, energy and wellness with IV drip therapy tailored to your needs.",
    image: "/services/iv-drip.webp",
    category: "facials",
    duration: "50 to 80 minutes in total",
    note: "Free Geneo facial with every 1000 ml IV drip session on Fridays and Saturdays, by appointment only.",
    treatments: ["Basic hydration", "Hangover relief", "Beauty glow", "Energy boost", "Athletic performance", "Immunity boost"],
    highlightsTitle: "Types of IV drip",
    highlights: [
      { title: "Basic hydration", text: "Replenishes fluids and electrolytes quickly. A pick-me-up for dehydration and low energy." },
      { title: "Hangover relief", text: "Designed to ease symptoms like headache, nausea and fatigue." },
      { title: "Beauty glow", text: "Vitamins and antioxidants that support healthy, glowing skin." },
      { title: "Energy boost", text: "A blend of vitamins and minerals to help you feel energized and focused." },
      { title: "Athletic performance", text: "Vitamins, minerals and amino acids that support recovery and endurance." },
      { title: "Immunity boost", text: "A blend of vitamins and antioxidants to help your body stay healthy." },
    ],
    faqs: [
      { q: "What is IV drip hydration?", a: "A therapy that delivers fluids, vitamins and minerals directly into your bloodstream for fast absorption." },
      { q: "How often should I get IV drip therapy?", a: "It depends on your needs and goals. Some people come weekly, others only occasionally. Our team will help you choose a schedule." },
      { q: "Is IV drip hydration safe?", a: "Yes, when it is given by trained professionals. Our team has experience with IV therapy and looks after your comfort throughout." },
      { q: "How long does a session take?", a: "The drip itself usually takes 30 to 60 minutes. Plan on 50 to 80 minutes in total, including your consultation." },
    ],
  },
  {
    slug: "glace-treatment",
    name: "Glacé Treatment",
    summary: "A facial treatment that starts with a skin analysis, so it fits your skin type and concerns.",
    image: "/services/glace-treatment.webp",
    video: "/services/glace-treatment.mp4",
    category: "facials",
    treatments: ["Glacé treatment"],
  },
  {
    slug: "laser-hair-removal",
    name: "Laser hair removal",
    summary: "Long-lasting smoothness with precise laser care, always after a consultation.",
    price: "Starting at $199",
    image: "/services/laser-hair-removal.webp",
    category: "laser",
    treatments: ["Laser hair removal", "Men's laser hair removal"],
  },
];
