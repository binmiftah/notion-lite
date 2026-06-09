"use client";

import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getRoot, $isParagraphNode } from "lexical";
import { $isHeadingNode } from "@lexical/rich-text";
import { $isQuoteNode } from "@lexical/rich-text";

function updateEmptyBlockClasses(rootElement: HTMLElement) {
  const blocks = rootElement.querySelectorAll("p, h1, h2, h3, blockquote");

  blocks.forEach((element) => {
    const text = element.textContent ?? "";
    if (text.length === 0) {
      element.classList.add("is-empty");
    } else {
      element.classList.remove("is-empty");
    }
  });
}

export function PlaceholderPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    const rootElement = editor.getRootElement();
    if (!rootElement) return;

    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const root = $getRoot();
        root.getChildren().forEach((child) => {
          const isEmptyBlock =
            ($isParagraphNode(child) ||
              $isHeadingNode(child) ||
              $isQuoteNode(child)) &&
            child.getTextContent().length === 0;

          if (isEmptyBlock) {
            // Classes are applied via DOM sync below
          }
        });
      });

      updateEmptyBlockClasses(rootElement);
    });
  }, [editor]);

  return null;
}
