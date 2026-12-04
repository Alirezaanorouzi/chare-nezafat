import type { BlogSection } from "@/lib/blog-types";

/** Admin textarea: sections separated by --- ; optional ## heading as first line of a section */
export function parseBlogSections(raw: string): BlogSection[] {
  const parts = raw
    .split(/\n---\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.map((part) => {
    const lines = part.split("\n");
    let heading: string | undefined;
    let bodyStart = 0;
    if (lines[0]?.startsWith("## ")) {
      heading = lines[0].slice(3).trim();
      bodyStart = 1;
    }
    const paragraphs = lines
      .slice(bodyStart)
      .join("\n")
      .split(/\n\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    return { heading, paragraphs };
  });
}

export function formatBlogSections(sections: BlogSection[]): string {
  return sections
    .map((sec) => {
      const head = sec.heading ? `## ${sec.heading}\n\n` : "";
      return `${head}${sec.paragraphs.join("\n\n")}`.trim();
    })
    .join("\n---\n");
}