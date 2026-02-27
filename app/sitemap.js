import { getWorks } from "../lib/works";

export default async function sitemap() {
  const base = "https://deverx.studio";
  const works = await getWorks();

  const staticUrls = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/works`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/?lang=en`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/works?lang=en`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about?lang=en`, changeFrequency: "monthly", priority: 0.7 }
  ];

  const workUrls = works.flatMap((work) => [
    { url: `${base}/works/${work.slug}`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/works/${work.slug}?lang=en`, changeFrequency: "monthly", priority: 0.6 }
  ]);

  return [...staticUrls, ...workUrls];
}
