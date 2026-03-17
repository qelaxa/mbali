export type Program = {
  id: string;
  title: string;
  icon: "heartPulse" | "bookOpenCheck" | "sparkles" | "megaphone";
  intro: string;
  description: string;
  outcomes: string[];
  cta: {
    label: string;
    href: string;
  };
};

export const programs: Program[] = [
  {
    id: "mental-health-advocacy",
    title: "Mental Health Advocacy",
    icon: "heartPulse",
    intro:
      "Building brave, stigma-free conversations around emotional wellbeing in rural communities.",
    description:
      "Lukhanyo Iwethu creates safe spaces for young people, caregivers, and community leaders to discuss stress, grief, trauma, depression, and hope. Through village dialogues, awareness campaigns, and youth-led storytelling, we challenge harmful myths and encourage support-seeking before crises deepen.",
    outcomes: [
      "Normalizes open dialogue around mental wellness",
      "Equips facilitators and local leaders with referral awareness",
      "Strengthens peer support and community care networks"
    ],
    cta: {
      label: "Host a dialogue session",
      href: "/contact"
    }
  },
  {
    id: "inclusive-education",
    title: "Inclusive Education for Disabled Children",
    icon: "bookOpenCheck",
    intro:
      "Helping disabled children access learning spaces where they feel seen, supported, and capable.",
    description:
      "We address barriers that keep disabled children out of classrooms or limit their participation once they arrive. Our work supports school readiness, accessibility awareness, caregiver confidence, and community understanding so children can learn with belonging rather than exclusion.",
    outcomes: [
      "Supports school and caregiver awareness on inclusion",
      "Encourages adaptive learning and accessible participation",
      "Builds confidence, routine, and belonging for children"
    ],
    cta: {
      label: "Support inclusive learning",
      href: "/get-involved"
    }
  },
  {
    id: "community-workshops",
    title: "Community Workshops",
    icon: "sparkles",
    intro:
      "Practical, creative workshops that strengthen skills, confidence, and local connection.",
    description:
      "Our workshops bring together children, youth, parents, and volunteers around creative arts, STEM exploration, life skills, adaptive physical activity, and rights-based learning. Each session is designed to be welcoming, hands-on, and relevant to village realities.",
    outcomes: [
      "Creates joyful and accessible learning experiences",
      "Builds practical skills and youth confidence",
      "Connects families, volunteers, and local partners"
    ],
    cta: {
      label: "Join upcoming workshops",
      href: "/workshops"
    }
  },
  {
    id: "social-media-advocacy",
    title: "Social Media Advocacy",
    icon: "megaphone",
    intro:
      "Using storytelling and digital tools to amplify voices from rural communities.",
    description:
      "Young people can be powerful advocates when they have the skills to tell their stories ethically and effectively. We guide participants in media literacy, digital storytelling, and advocacy content so they can challenge stigma, celebrate resilience, and mobilize support online.",
    outcomes: [
      "Builds confidence in storytelling and public advocacy",
      "Improves digital literacy and responsible media use",
      "Raises visibility for disability inclusion and mental health"
    ],
    cta: {
      label: "Partner on an advocacy campaign",
      href: "/get-involved"
    }
  }
];
