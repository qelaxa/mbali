export type StoryCategory =
  | "Mental Health"
  | "Disability Inclusion"
  | "Education"
  | "Community Stories"
  | "Advocacy";

export type Story = {
  slug: string;
  title: string;
  excerpt: string;
  category: StoryCategory;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  content: string[];
};

export const stories: Story[] = [
  {
    slug: "breaking-mental-health-stigma-in-villages",
    title: "Breaking Mental Health Stigma in Villages",
    excerpt:
      "How trusted local conversations can turn fear, silence, and misinformation into care, confidence, and support-seeking.",
    category: "Mental Health",
    date: "2026-03-04",
    readTime: "5 min read",
    author: "Lukhanyo Iwethu Team",
    featured: true,
    content: [
      "In many rural communities, mental health is still discussed in whispers or not at all. Young people carry stress, grief, and anxiety without language for what they are feeling, and caregivers may not know where to turn for support.",
      "Our dialogue circles begin by creating trust. We gather youth, parents, local leaders, and facilitators in a shared space where stories are respected and practical information is delivered with compassion rather than judgment.",
      "As stigma decreases, communities are better able to notice early signs of distress, encourage help-seeking, and build everyday support systems that do not depend on a single event. That shift is slow, but it is deeply transformative."
    ]
  },
  {
    slug: "empowering-disabled-youth-through-education",
    title: "Empowering Disabled Youth Through Education",
    excerpt:
      "Inclusive learning is not only about access to a classroom. It is about dignity, participation, and the confidence to imagine a future.",
    category: "Disability Inclusion",
    date: "2026-02-19",
    readTime: "4 min read",
    author: "Community Programs Desk",
    content: [
      "Disabled children often face layered barriers that begin before school starts and continue inside the classroom. Families may be told that a child cannot keep up, while teachers may lack support or training in inclusive methods.",
      "We work alongside caregivers and schools to shift this reality. Through awareness sessions, adaptive learning activities, and community advocacy, children are given more room to participate and belong.",
      "When inclusion becomes visible, the entire community learns. Siblings become allies, teachers gain confidence, and children begin to see their own potential more clearly."
    ]
  },
  {
    slug: "building-support-systems-in-rural-communities",
    title: "Building Support Systems in Rural Communities",
    excerpt:
      "Strong support does not arrive from one institution alone. It grows when families, volunteers, schools, and leaders move together.",
    category: "Community Stories",
    date: "2026-01-28",
    readTime: "6 min read",
    author: "Field Outreach Team",
    content: [
      "A sustainable support system is local, relational, and consistent. It includes the people already present in a child or young person's life and strengthens the ties between them.",
      "Our workshops are designed to bring different parts of the community into one room. That shared context helps participants understand each other's roles and identify small actions that can continue long after the workshop ends.",
      "This approach does not rely on one-off inspiration. It is built around practical next steps, collective accountability, and the belief that change is strongest when communities shape it themselves."
    ]
  },
  {
    slug: "why-inclusive-learning-matters",
    title: "Why Inclusive Learning Matters",
    excerpt:
      "Inclusive learning environments support achievement, belonging, and participation for every child, not only those already thriving.",
    category: "Education",
    date: "2025-12-12",
    readTime: "4 min read",
    author: "Education Partnerships Team",
    content: [
      "When learning spaces are designed only for the easiest path, many children are pushed to the margins. Inclusive learning asks a different question: what support does each child need to participate with dignity?",
      "This could mean flexible activities, caregiver engagement, peer support, visual aids, or the removal of attitudes that frame disability as incapacity. Small adjustments can make a major difference.",
      "Communities that invest in inclusive learning invest in stronger futures. Children grow in confidence, caregivers feel less isolated, and schools become more reflective of the communities they serve."
    ]
  },
  {
    slug: "voices-from-the-village",
    title: "Voices from the Village",
    excerpt:
      "Stories from parents, youth, and volunteers remind us that change often begins with being seen, heard, and believed.",
    category: "Advocacy",
    date: "2025-11-22",
    readTime: "3 min read",
    author: "Storytelling Initiative",
    content: [
      "Advocacy is strongest when it grows from lived experience. Our storytelling spaces encourage participants to reflect on challenge, resilience, and what meaningful support looks like in their own context.",
      "These stories help communities recognize both pain and possibility. They also help supporters, donors, and partners understand why long-term investment in inclusion and mental wellness matters.",
      "Every testimony carries more than information. It carries trust. We honor that trust by making space for stories to influence action."
    ]
  }
];
