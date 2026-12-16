// Snippets store the language label (e.g. "JavaScript"); Prism needs the id.
// Colors follow GitHub's language colors so they feel familiar.
export const languages = [
  { label: "JavaScript", id: "javascript", color: "#f1e05a" },
  { label: "TypeScript", id: "typescript", color: "#3178c6" },
  { label: "React JSX", id: "jsx", color: "#61dafb" },
  { label: "React TSX", id: "tsx", color: "#3178c6" },
  { label: "Python", id: "python", color: "#3572a5" },
  { label: "Java", id: "java", color: "#b07219" },
  { label: "C#", id: "csharp", color: "#178600" },
  { label: "C", id: "c", color: "#555555" },
  { label: "Go", id: "go", color: "#00add8" },
  { label: "Rust", id: "rust", color: "#dea584" },
  { label: "Ruby", id: "ruby", color: "#701516" },
  { label: "Swift", id: "swift", color: "#f05138" },
  { label: "Kotlin", id: "kotlin", color: "#a97bff" },
  { label: "Dart", id: "dart", color: "#00b4ab" },
  { label: "Scala", id: "scala", color: "#c22d40" },
  { label: "Elixir", id: "elixir", color: "#6e4a7e" },
  { label: "R", id: "r", color: "#198ce7" },
  { label: "CSS", id: "css", color: "#663399" },
  { label: "Shell", id: "bash", color: "#89e051" },
] as const;

export const languageLabels = languages.map((l) => l.label);

function find(label: string) {
  return languages.find((l) => l.label.toLowerCase() === label.toLowerCase());
}

export function languageId(label: string) {
  return find(label)?.id ?? "javascript";
}

export function languageColor(label: string) {
  return find(label)?.color ?? "#888888";
}
