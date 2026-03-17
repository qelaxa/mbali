import type { Metadata } from "next";

const SITE_URL = "https://lukhanyolwami.org";
const SITE_NAME = "Lukhanyo Iwethu";
const DEFAULT_DESCRIPTION =
  "Lukhanyo Iwethu empowers children and youth in rural South African communities through inclusive education, mental health awareness, community workshops, and advocacy.";
const KEYWORDS = [
  "Lukhanyo Iwethu",
  "NGO",
  "rural education",
  "youth empowerment",
  "inclusive education",
  "disabled children",
  "mental health awareness",
  "community workshops",
  "disability inclusion",
  "storytelling advocacy"
];

type MetadataInput = {
  title?: string;
  description?: string;
  path?: string;
};

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/"
}: MetadataInput = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const url = new URL(path, SITE_URL).toString();

  return {
    title: fullTitle,
    description,
    keywords: KEYWORDS,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: path
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [
        {
          url: "/images/og-image.svg",
          width: 1200,
          height: 630,
          alt: "Lukhanyo Iwethu community impact"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/og-image.svg"]
    }
  };
}

export const siteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  email: "Mbalithio@gmail.com",
  keywords: KEYWORDS
};
