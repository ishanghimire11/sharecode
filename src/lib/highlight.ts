import Prism from "prismjs";

// Order matters: some grammars extend others (tsx needs jsx + typescript, scala needs java).
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-c";
import "prismjs/components/prism-go";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-swift";
import "prismjs/components/prism-kotlin";
import "prismjs/components/prism-dart";
import "prismjs/components/prism-scala";
import "prismjs/components/prism-elixir";
import "prismjs/components/prism-r";
import "prismjs/components/prism-css";
import "prismjs/components/prism-bash";

/** Returns highlighted HTML. Prism escapes the input, so the result is safe to inject. */
export function highlight(code: string, languageId: string) {
  const grammar = Prism.languages[languageId] ?? Prism.languages.javascript;
  return Prism.highlight(code, grammar, languageId);
}
