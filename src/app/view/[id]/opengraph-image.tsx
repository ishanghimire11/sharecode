import { languageColor } from "@/lib/languages";
import { ogCard, ogSize } from "@/lib/og";
import { getSnippet } from "@/lib/snippets";

export const alt = "Code snippet on sharecode";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const snippet = await getSnippet((await params).id);
  if (!snippet) return ogCard({ title: "Snippet not found" });

  return ogCard({
    title: snippet.name,
    subtitle: snippet.description || undefined,
    tag: snippet.language,
    tagColor: languageColor(snippet.language),
    code: snippet.code.trim(),
  });
}
