import type { EditorThemeClasses } from "lexical";

export const editorTheme: EditorThemeClasses = {
  paragraph: "notion-paragraph mb-1 leading-7 text-zinc-100",
  heading: {
    h1: "notion-h1 text-4xl font-bold mb-2 mt-6 text-zinc-50",
    h2: "notion-h2 text-2xl font-semibold mb-2 mt-4 text-zinc-50",
    h3: "notion-h3 text-xl font-semibold mb-1 mt-3 text-zinc-100",
  },
  quote:
    "notion-quote border-l-4 border-zinc-600 pl-4 py-1 my-2 text-zinc-300 italic",
  list: {
    ul: "notion-ul list-disc list-outside ml-6 my-1",
    ol: "notion-ol list-decimal list-outside ml-6 my-1",
    listitem: "notion-listitem leading-7 text-zinc-100",
    listitemChecked:
      "notion-checklist-checked line-through text-zinc-500 opacity-70",
    listitemUnchecked: "notion-checklist-unchecked",
    checklist: "notion-checklist list-none ml-0 my-1 space-y-1",
    nested: {
      listitem: "notion-nested-listitem",
    },
  },
  code: "notion-code bg-zinc-950 font-mono text-sm border border-zinc-800 p-4 rounded-lg my-2 block text-emerald-300 whitespace-pre-wrap overflow-x-auto",
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline underline-offset-2",
    code: "bg-zinc-800 text-pink-300 px-1.5 py-0.5 rounded font-mono text-sm",
    highlight: "rounded px-0.5",
  },
};
