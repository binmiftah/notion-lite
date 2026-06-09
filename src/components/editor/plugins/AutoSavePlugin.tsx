"use client";

import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import type { SerializedEditorState } from "lexical";
import { AUTOSAVE_DEBOUNCE_MS } from "@/lib/constants";
import { useDebouncedCallback } from "@/hooks/useDebouncedCallback";

interface AutoSavePluginProps {
  documentId: string;
  onSave: (documentId: string, content: SerializedEditorState) => void;
}

export function AutoSavePlugin({ documentId, onSave }: AutoSavePluginProps) {
  const [editor] = useLexicalComposerContext();

  const debouncedSave = useDebouncedCallback(
    (id: string, content: SerializedEditorState) => {
      onSave(id, content);
    },
    AUTOSAVE_DEBOUNCE_MS,
  );

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      const json = editorState.toJSON();
      debouncedSave(documentId, json);
    });
  }, [editor, documentId, debouncedSave]);

  return null;
}
