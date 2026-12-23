import { curatedProjects, type ProjectItem } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  stargazers_count: number;
  pushed_at: string;
  updated_at: string;
}

const EXCLUDED_REPOS = new Set([siteConfig.githubUsername.toLowerCase()]);

const fallbackImages = [
  "/images/service-engineering.jpg",
  "/images/service-ai-cloud.jpg",
  "/images/case-fintech.jpg",
  "/images/case-logistics.jpg",
];

function formatTitleFromSlug(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Fetches live public repositories from https://github.com/yisaudavidoreoluwa
 * (revalidated hourly), enriching known shipped repos with curated architectural
 * detail and automatically displaying any newly pushed repositories.
 * Gracefully falls back to `curatedProjects` when offline or rate-limited.
 */
export async function getCompletedProjects(): Promise<ProjectItem[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "rupal-technologies-website",
    };

    if (process.env.GITHUB_TOKEN?.trim()) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${siteConfig.githubUsername}/repos?per_page=100&sort=updated`,
      {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      }
    );

    if (!res.ok) {
      return curatedProjects;
    }

    const repos = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(repos) || repos.length === 0) {
      return curatedProjects;
    }

    const validRepos = repos.filter(
      (repo) => !EXCLUDED_REPOS.has(repo.name.toLowerCase())
    );

    const curatedByRepo = new Map(
      curatedProjects.map((project) => [project.repoName.toLowerCase(), project])
    );

    const merged: ProjectItem[] = validRepos.map((repo, idx) => {
      const existing = curatedByRepo.get(repo.name.toLowerCase());
      if (existing) {
        return {
          ...existing,
          repoUrl: repo.html_url || existing.repoUrl,
          liveUrl:
            repo.homepage && repo.homepage.trim().length > 0
              ? repo.homepage.trim()
              : existing.liveUrl,
          language: repo.language || existing.language,
          stars: repo.stargazers_count ?? existing.stars,
          updatedAt: (repo.pushed_at || repo.updated_at || existing.updatedAt).slice(
            0,
            10
          ),
          isFork: repo.fork,
        };
      }

      const slug = repo.name.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      return {
        slug,
        repoName: repo.name,
        index: String(idx + 1).padStart(2, "0"),
        title: formatTitleFromSlug(repo.name),
        clientCategory: repo.fork
          ? "Extended Open-Source Engineering"
          : "Rupal Shipped Engineering Project",
        statusLabel: repo.fork ? "Shipped · Customized" : "Shipped · Live Repo",
        industry: "Software Engineering",
        services: ["software-engineering"],
        image: fallbackImages[idx % fallbackImages.length],
        imageAlt: `${formatTitleFromSlug(repo.name)} — software engineering project by Rupal Technologies Limited`,
        summary:
          repo.description?.trim() ||
          "A production repository maintained and shipped by Rupal Technologies Limited.",
        challenge:
          "Addressing a real operational or digital-experience need with clean, maintainable, and deployable engineering.",
        solution:
          repo.description?.trim() ||
          "Architected, implemented, and published transparently on GitHub with modern web tooling.",
        architectureHighlights: [
          `Primary implementation language: ${repo.language || "Web / JavaScript"}`,
          "Version-controlled and maintained publicly on GitHub",
          repo.homepage
            ? `Live production deployment available at ${repo.homepage}`
            : "Structured for rapid cloud or Vercel deployment",
        ],
        outcomes: [
          {
            label: "Source Control",
            value: "Public Repo",
            detail: "Openly inspectable on GitHub",
          },
          {
            label: "Stack",
            value: repo.language || "Multi-Stack",
            detail: "Primary detected repository language",
          },
          {
            label: "Status",
            value: repo.homepage ? "Deployed" : "Shipped",
            detail: repo.homepage ? "Live preview active" : "Repository published",
          },
        ],
        techStack: Array.from(
          new Set(
            [repo.language, ...(repo.topics ?? [])].filter(
              (t): t is string => Boolean(t && t.trim())
            )
          )
        ),
        language: repo.language || "Software",
        repoUrl: repo.html_url,
        liveUrl:
          repo.homepage && repo.homepage.trim().length > 0
            ? repo.homepage.trim()
            : undefined,
        updatedAt: (repo.pushed_at || repo.updated_at || "2026-01-01").slice(
          0,
          10
        ),
        stars: repo.stargazers_count ?? 0,
        featured: false,
        isFork: repo.fork,
      };
    });

    // Ensure flagship curated order first, followed by newly discovered repos
    const orderMap = new Map(
      curatedProjects.map((p, index) => [p.slug.toLowerCase(), index])
    );

    return merged
      .sort((a, b) => {
        const idxA = orderMap.has(a.slug.toLowerCase())
          ? (orderMap.get(a.slug.toLowerCase()) as number)
          : 999;
        const idxB = orderMap.has(b.slug.toLowerCase())
          ? (orderMap.get(b.slug.toLowerCase()) as number)
          : 999;
        if (idxA !== idxB) return idxA - idxB;
        return b.updatedAt.localeCompare(a.updatedAt);
      })
      .map((item, i) => ({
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
  return all.find((project) => project.slug.toLowerCase() === slug.toLowerCase());
}
