"use client";

import { useMemo } from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import type { SerializedEditorState } from "lexical";
import { editorNodes } from "@/lib/editor/nodes";
import { editorTheme } from "@/lib/editor/theme";
import { createEmptyEditorState } from "@/lib/editor/initialState";
import { PLACEHOLDER_TEXT } from "@/lib/constants";
import { AutoSavePlugin } from "@/components/editor/plugins/AutoSavePlugin";
import { EnsureEmptyBlockPlugin } from "@/components/editor/plugins/EnsureEmptyBlockPlugin";
import { MarkdownShortcutsPlugin } from "@/components/editor/plugins/MarkdownShortcutsPlugin";
import { SlashCommandPlugin } from "@/components/editor/plugins/SlashCommandPlugin";
import { FloatingToolbarPlugin } from "@/components/editor/plugins/FloatingToolbarPlugin";
import { PlaceholderPlugin } from "@/components/editor/plugins/PlaceholderPlugin";

interface NotionEditorProps {
  documentId: string;
  initialContent: SerializedEditorState | null;
  onSave: (documentId: string, content: SerializedEditorState) => void;
}

export function NotionEditor({
  documentId,
  initialContent,
  onSave,
}: NotionEditorProps) {
  const initialConfig = useMemo(
    () => ({
      namespace: "NotionLiteEditor",
      theme: editorTheme,
      nodes: editorNodes,
      editorState: JSON.stringify(initialContent ?? createEmptyEditorState()),
      onError(error: Error) {
        console.error(error);
      },
    }),
    // Only re-init when switching documents
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [documentId],
  );

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="notion-editor relative w-full">
        <RichTextPlugin
          contentEditable={
            <ContentEditable
              className="notion-content-editable min-h-[60vh] outline-none caret-indigo-400 selection:bg-indigo-500/30"
              aria-label="Document editor"
              data-placeholder={PLACEHOLDER_TEXT}
            />
          }
          placeholder={null}
          ErrorBoundary={LexicalErrorBoundary}
        />
        <HistoryPlugin />
        <ListPlugin />
        <CheckListPlugin />
        <PlaceholderPlugin />
        <MarkdownShortcutsPlugin />
        <SlashCommandPlugin />
        <FloatingToolbarPlugin />
        <AutoSavePlugin documentId={documentId} onSave={onSave} />
        <EnsureEmptyBlockPlugin />
      </div>
    </LexicalComposer>
  );
}
