import { curatedProjects, type ProjectItem } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

interface GitHubRepo {
  name: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  private?: boolean;
  fork?: boolean;
  pushed_at: string;
  updated_at: string;
}

/**
 * Exclude the GitHub profile config repo and this corporate website repo itself
 * so only product/client implementations are rendered.
 */
const EXCLUDED_REPOS = new Set([
  siteConfig.githubUsername.toLowerCase(),
  "rupaltechnologies",
]);

const fallbackImages = [
  "/images/rupal-studio.jpg",
  "/images/rupal-ai.jpg",
  "/images/rupal-cloud.jpg",
  "/images/rupal-fintech.jpg",
];

function formatTitleFromSlug(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Synchronizes BOTH private and public projects when GITHUB_TOKEN is provided
 * (using `/user/repos?visibility=all&affiliation=owner`), or public repos only
 * when unauthenticated.
 *
 * SECURITY / IP PRIVACY:
 * Source code repository URLs (`html_url`) are NEVER returned or rendered
 * publicly — only live deployment site links (`liveUrl`) and project summaries.
 */
export async function getCompletedProjects(): Promise<ProjectItem[]> {
  const token = process.env.GITHUB_TOKEN?.trim();

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "rupal-technologies-website",
    };

    const endpoint = token
      ? "https://api.github.com/user/repos?visibility=all&affiliation=owner&per_page=100&sort=updated"
      : `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated`;

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(endpoint, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) {
      return curatedProjects;
    }

    const repos = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(repos) || repos.length === 0) {
      return curatedProjects;
    }

    const curatedByRepo = new Map(
      curatedProjects.map((project) => [project.repoName.toLowerCase(), project])
    );

    const seen = new Set<string>();
    const merged: ProjectItem[] = [];

    // 1) Merge live metadata into every curated private/public project first
    const repoByName = new Map(
      repos.map((r) => [r.name.toLowerCase(), r])
    );

    for (const curated of curatedProjects) {
      const liveRepo = repoByName.get(curated.repoName.toLowerCase());
      seen.add(curated.repoName.toLowerCase());

      if (liveRepo) {
        merged.push({
          ...curated,
          liveUrl:
            liveRepo.homepage && liveRepo.homepage.trim().length > 0
              ? liveRepo.homepage.trim()
              : curated.liveUrl,
          language: liveRepo.language || curated.language,
          visibility: liveRepo.private ? "Private" : curated.visibility,
          updatedAt: (
            liveRepo.pushed_at ||
            liveRepo.updated_at ||
            curated.updatedAt
          ).slice(0, 10),
        });
      } else {
        merged.push(curated);
      }
    }

    // 2) Automatically surface any additional private/public repos not yet curated
    repos.forEach((repo, idx) => {
      const key = repo.name.toLowerCase();
      if (seen.has(key) || EXCLUDED_REPOS.has(key) || curatedByRepo.has(key)) {
        return;
      }

      const slug = key.replace(/[^a-z0-9-]+/g, "-");
      const title = formatTitleFromSlug(repo.name);
      const isPrivate = Boolean(repo.private);
      const cleanLive =
        repo.homepage &&
        repo.homepage.trim().length > 0 &&
        !repo.homepage.includes("github.com")
          ? repo.homepage.trim()
          : undefined;

      merged.push({
        slug,
        repoName: repo.name,
        index: String(merged.length + 1).padStart(2, "0"),
        title,
        clientCategory: isPrivate
          ? "Private Rupal Technologies Implementation"
          : "Shipped Rupal Digital Product",
        statusLabel: isPrivate ? "Private · Build" : "Live · Platform",
        visibility: isPrivate ? "Private" : "Public",
        industry: "Software Engineering",
        services: ["software-engineering"],
        image: fallbackImages[idx % fallbackImages.length],
        imageAlt: `${title} — software platform engineered by Rupal Technologies Limited`,
        summary:
          repo.description?.trim() ||
          "A custom platform engineered and maintained by Rupal Technologies Limited.",
        challenge:
          "Solving a real operational or digital product challenge with secure, scalable, and maintainable engineering.",
        solution:
          repo.description?.trim() ||
          "Designed, implemented, and prepared for real-world production deployment by Rupal Technologies Limited.",
        architectureHighlights: [
          `Primary engineering language: ${repo.language || "Modern Web Stack"}`,
          isPrivate
            ? "Private proprietary build — live demonstration available upon request"
            : "Production-ready web implementation by Rupal Technologies Limited",
          cleanLive
            ? `Live deployment active at ${cleanLive}`
            : "Configured for secure cloud & Vercel deployment",
        ],
        outcomes: [
          {
            label: "Visibility",
            value: isPrivate ? "Private Build" : "Live Product",
            detail: isPrivate
              ? "Proprietary implementation owned by Rupal"
              : "Accessible public platform",
          },
          {
            label: "Stack",
            value: repo.language || "Multi-Stack",
            detail: "Primary detected engineering stack",
          },
          {
            label: "Access",
            value: cleanLive ? "Live Site" : "On Request",
            detail: cleanLive
              ? "Direct live deployment link available"
              : "Request a walkthrough via WhatsApp",
          },
        ],
        techStack: Array.from(
          new Set(
            [repo.language, ...(repo.topics ?? [])].filter(
              (t): t is string => Boolean(t && t.trim())
            )
          )
        ),
        language: repo.language || (isPrivate ? "Private" : "Web"),
        liveUrl: cleanLive,
        updatedAt: (repo.pushed_at || repo.updated_at || "2026-01-01").slice(
          0,
          10
        ),
        featured: false,
      });
    });

    return merged.map((item, i) => ({
      ...item,
      index: String(i + 1).padStart(2, "0"),
    }));
  } catch {
    return curatedProjects;
  }
}

export async function getCompletedProjectBySlug(
  slug: string
): Promise<ProjectItem | undefined> {
  const all = await getCompletedProjects();
  return all.find(
    (project) => project.slug.toLowerCase() === slug.toLowerCase()
  );
}
