import { promises as fs } from "fs";
import path from "path";

const worksDir = path.join(process.cwd(), "content", "works");

function parseFrontmatter(raw) {
  const normalizedRaw = raw.replace(/^\uFEFF/, "");
  const match = normalizedRaw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const [, frontmatter, body] = match;
  const data = {};

  frontmatter.split(/\r?\n/).forEach((line) => {
    if (!line.trim()) return;
    const index = line.indexOf(":");
    if (index === -1) return;
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim();
    data[key] = value;
  });

  return { data, body };
}

function normalizeWork(data) {
  const services = data.services ? data.services.split("|").map((item) => item.trim()) : [];
  const tools = data.tools ? data.tools.split("|").map((item) => item.trim()) : [];
  const team = data.team
    ? data.team.split("|").map((entry) => {
        const [role, name] = entry.split("=");
        return { role: (role || "").trim(), name: (name || "").trim() };
      })
    : [];
  const credits = data.credits
    ? data.credits.split("|").map((entry) => {
        const [label, url] = entry.split("=");
        return { label: (label || "").trim(), url: (url || "").trim() };
      })
    : [];

  return {
    slug: data.slug,
    title: data.title || data.slug,
    year: data.year,
    type: data.type || "Video",
    contentType: data.contentType || "Реклама",
    contentTypeEn: data.contentTypeEn || "Advertising",
    client: data.client || "Unknown",
    category: data.category || "General",
    preview: data.preview,
    summaryRu: data.summaryRu || "",
    summaryEn: data.summaryEn || data.summaryRu || "",
    narrativeRu: data.narrativeRu || "",
    narrativeEn: data.narrativeEn || data.narrativeRu || "",
    services,
    tools,
    team,
    credits,
    challengeRu: data.challengeRu || "",
    challengeEn: data.challengeEn || data.challengeRu || "",
    solutionRu: data.solutionRu || "",
    solutionEn: data.solutionEn || data.solutionRu || "",
    resultRu: data.resultRu || "",
    resultEn: data.resultEn || data.resultRu || "",
    media: {
      type: data.mediaType || "video",
      src: data.mediaSrc,
      fallbackSrc: data.mediaFallbackSrc,
      poster: data.poster
    },
    beforeAudio: data.beforeAudio,
    afterAudio: data.afterAudio,
    audioFallback: data.audioFallback
  };
}

export async function getWorks() {
  let files = [];

  try {
    files = await fs.readdir(worksDir);
  } catch {
    return [];
  }

  const markdownFiles = files.filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  const works = await Promise.all(
    markdownFiles.map(async (file) => {
      const fullPath = path.join(worksDir, file);
      const raw = await fs.readFile(fullPath, "utf8");
      const { data } = parseFrontmatter(raw);
      return normalizeWork(data);
    })
  );

  return works
    .filter((item) => item.slug)
    .sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
}

export async function getWorkBySlug(slug) {
  const works = await getWorks();
  return works.find((item) => item.slug === slug);
}
