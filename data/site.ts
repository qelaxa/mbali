export const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/workshops", label: "Workshops" },
  { href: "/stories", label: "Stories" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" }
] as const;

export const programHighlights = [
  {
    title: "Mental Health & Stigma",
    description:
      "Safe community conversations, youth-led dialogue circles, and practical awareness campaigns that replace silence with support.",
    href: "/programs#mental-health-advocacy",
    icon: "heartPulse"
  },
  {
    title: "Inclusive Education",
    description:
      "Support for disabled children through advocacy, school partnerships, and learning spaces where every child belongs.",
    href: "/programs#inclusive-education",
    icon: "bookOpenCheck"
  },
  {
    title: "Social Media Advocacy",
    description:
      "Storytelling and digital literacy that help young people share their realities, challenge stigma, and inspire action.",
    href: "/programs#social-media-advocacy",
    icon: "megaphone"
  }
] as const;

export const impactStats = [
  {
    label: "Villages Reached",
    value: 18,
    suffix: "+"
  },
  {
    label: "Workshops Conducted",
    value: 54,
    suffix: "+"
  },
  {
    label: "Youth Supported",
    value: 840,
    suffix: "+"
  },
  {
    label: "Community Volunteers",
    value: 96,
    suffix: "+"
  }
] as const;

export const testimonials = [
  {
    name: "Nomsa M.",
    role: "Parent and caregiver",
    quote:
      "For the first time, my daughter entered a learning space where her needs were not treated like a burden. She came home proud and excited to return.",
    location: "Qonce district"
  },
  {
    name: "Akhona L.",
    role: "Youth workshop participant",
    quote:
      "The mental health dialogue gave me words for what I was feeling. It helped me speak to my friends and ask for support without shame.",
    location: "Rural village network"
  },
  {
    name: "Sibongile D.",
    role: "Community volunteer",
    quote:
      "These workshops do more than teach. They connect families, schools, and young people around a shared belief that every child matters.",
    location: "Eastern Cape outreach"
  }
] as const;

export const coreValues = [
  "Inclusion",
  "Dignity",
  "Empowerment",
  "Compassion",
  "Community Partnership",
  "Advocacy"
] as const;

export const approachPillars = [
  {
    title: "Inclusive Education",
    description:
      "We work with caregivers, schools, and communities to create learning pathways that welcome disabled children with dignity and practical support."
  },
  {
    title: "Mental Health Awareness",
    description:
      "We open conversations around mental wellness, grief, stress, and stigma so young people and families can seek support earlier."
  },
  {
    title: "Community Action",
    description:
      "We bring together local leaders, parents, facilitators, and volunteers to turn awareness into sustained action in each village."
  }
] as const;

export const faqItems = [
  {
    question: "How can I volunteer with Lukhanyo Iwethu?",
    answer:
      "You can support workshops, mentor youth, contribute specialist skills, or help with community events. Use the contact form to share your availability and experience."
  },
  {
    question: "Do you work directly with schools and caregivers?",
    answer:
      "Yes. Our programs are built around collaboration with families, educators, local leaders, and health or social support networks."
  },
  {
    question: "Can organizations partner on a workshop or campaign?",
    answer:
      "Yes. We welcome partnerships with NGOs, schools, health practitioners, donor groups, and community organizations aligned with our mission."
  }
] as const;
