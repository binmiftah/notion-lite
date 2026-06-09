import type { SerializedEditorState } from "lexical";

export interface DocumentPage {
  id: string;
  title: string;
  content: SerializedEditorState | null;
  updatedAt: number;
}

export interface WorkspaceData {
  documents: DocumentPage[];
  activeDocumentId: string;
  sidebarCollapsed: boolean;
}

export type SlashCommandOption = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export const DEFAULT_DOCUMENT_TITLE = "Untitled";

export const SLASH_COMMANDS: SlashCommandOption[] = [
  {
    id: "heading-1",
    label: "Heading 1",
    description: "Large section heading",
    icon: "H1",
  },
  {
    id: "todo-list",
    label: "Todo List",
    description: "Track tasks with checkboxes",
    icon: "☑",
  },
  {
    id: "code-block",
    label: "Code Block",
    description: "Capture a code snippet",
    icon: "</>",
  },
  {
    id: "bulleted-list",
    label: "Bulleted List",
    description: "Create a simple list",
    icon: "•",
  },
  {
    id: "quote",
    label: "Quote",
    description: "Capture a quote",
    icon: "❝",
  },
];
