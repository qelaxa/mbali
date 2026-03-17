export type EventCategory =
  | "Mental Health"
  | "Inclusive Education"
  | "Disability Support"
  | "Youth Storytelling"
  | "Community Training";

export type EventItem = {
  id: string;
  title: string;
  summary: string;
  date: string;
  location: string;
  capacity: number;
  category: EventCategory;
};

export const events: EventItem[] = [
  {
    id: "mental-health-awareness-dialogue",
    title: "Mental Health Awareness Dialogue",
    summary:
      "A facilitated conversation for youth, caregivers, and local leaders focused on stress, grief, emotional wellbeing, and stigma reduction.",
    date: "2026-04-18",
    location: "Mthatha Community Hall",
    capacity: 60,
    category: "Mental Health"
  },
  {
    id: "inclusive-education-strategies",
    title: "Inclusive Education Strategies",
    summary:
      "A practical session for educators and caregivers exploring accessible learning tools, classroom adaptations, and belonging-centered teaching.",
    date: "2026-05-02",
    location: "Dutywa Resource Centre",
    capacity: 45,
    category: "Inclusive Education"
  },
  {
    id: "youth-storytelling-advocacy",
    title: "Youth Storytelling & Advocacy",
    summary:
      "Young people learn how to shape stories, create short campaigns, and advocate for inclusion through ethical digital storytelling.",
    date: "2026-05-16",
    location: "Qonce Youth Hub",
    capacity: 40,
    category: "Youth Storytelling"
  },
  {
    id: "parent-support-circle",
    title: "Parent and Caregiver Support Circle",
    summary:
      "A small-group workshop for caregivers of disabled children to share experiences, practical strategies, and community referrals.",
    date: "2026-06-06",
    location: "Butterworth Family Centre",
    capacity: 30,
    category: "Disability Support"
  },
  {
    id: "community-action-for-inclusion",
    title: "Community Action for Inclusion",
    summary:
      "Village leaders, volunteers, and youth map local barriers and co-design actions that improve inclusion and follow-up support.",
    date: "2026-06-20",
    location: "Idutywa Civic Space",
    capacity: 55,
    category: "Community Training"
  },
  {
    id: "creative-arts-wellness-lab",
    title: "Creative Arts Wellness Lab",
    summary:
      "An expressive arts workshop blending movement, drawing, and reflection to help participants explore confidence, identity, and wellbeing.",
    date: "2026-07-11",
    location: "Ngqeleni Learning Garden",
    capacity: 36,
    category: "Mental Health"
  }
];
