"use client";

import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $createParagraphNode, $getRoot } from "lexical";

export function EnsureEmptyBlockPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const root = $getRoot();
        if (root.getChildrenSize() === 0) {
          editor.update(() => {
            const currentRoot = $getRoot();
            if (currentRoot.getChildrenSize() === 0) {
              currentRoot.append($createParagraphNode());
            }
          });
        }
      });
    });
  }, [editor]);

  return null;
}
