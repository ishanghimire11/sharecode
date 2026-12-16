import { ogCard, ogSize } from "@/lib/og";

export const alt = "sharecode: save and share code snippets";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    title: "Your code snippets, one link away.",
    subtitle: "Save the code you keep reaching for and share it with a link that just works.",
  });
}
