"use client";

import { useEffect } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $createHeadingNode,
  $createQuoteNode,
  HeadingTagType,
} from "@lexical/rich-text";
import { $createCodeNode } from "@lexical/code";
import {
  $createListItemNode,
  $createListNode,
} from "@lexical/list";
import {
  $createParagraphNode,
  $getSelection,
  $isRangeSelection,
  $isTextNode,
  COMMAND_PRIORITY_HIGH,
  KEY_SPACE_COMMAND,
  LexicalEditor,
} from "lexical";
import { $setBlocksType } from "@lexical/selection";
import { $getNearestBlockElementAncestorOrThrow } from "@lexical/utils";

type MarkdownTransform = {
  pattern: RegExp;
  transform: () => void;
};

function getBlockTextBeforeCursor(): string | null {
  const selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) {
    return null;
  }

  const anchorNode = selection.anchor.getNode();
  const block = $getNearestBlockElementAncestorOrThrow(anchorNode);
  const textContent = block.getTextContent();
  const offset = selection.anchor.offset;

  if (offset !== textContent.length) {
    return null;
  }

  return textContent;
}

function removeMatchedPrefix(matchLength: number) {
  const selection = $getSelection();
  if (!$isRangeSelection(selection)) return;

  const anchorNode = selection.anchor.getNode();
  if (!$isTextNode(anchorNode)) return;

  const text = anchorNode.getTextContent();
  const newText = text.slice(0, text.length - matchLength);
  anchorNode.setTextContent(newText);
}

export function MarkdownShortcutsPlugin() {
  const [editor] = useLexicalComposerContext();

  useEffect(() => {
    return editor.registerCommand(
      KEY_SPACE_COMMAND,
      (event) => {
        let handled = false;

        editor.update(() => {
          const blockText = getBlockTextBeforeCursor();
          if (blockText === null) return;

          const transforms: MarkdownTransform[] = [
            {
              pattern: /^###$/,
              transform: () => {
                removeMatchedPrefix(3);
                const selection = $getSelection();
                $setBlocksType(selection, () =>
                  $createHeadingNode("h3" as HeadingTagType),
                );
              },
            },
            {
              pattern: /^##$/,
              transform: () => {
                removeMatchedPrefix(2);
                const selection = $getSelection();
                $setBlocksType(selection, () =>
                  $createHeadingNode("h2" as HeadingTagType),
                );
              },
            },
            {
              pattern: /^#$/,
              transform: () => {
                removeMatchedPrefix(1);
                const selection = $getSelection();
                $setBlocksType(selection, () =>
                  $createHeadingNode("h1" as HeadingTagType),
                );
              },
            },
            {
              pattern: /^-$/,
              transform: () => {
                removeMatchedPrefix(1);
                const selection = $getSelection();
                if (!$isRangeSelection(selection)) return;

                $setBlocksType(selection, () => {
                  const listNode = $createListNode("bullet");
                  const listItem = $createListItemNode();
                  listItem.append($createParagraphNode());
                  listNode.append(listItem);
                  return listNode;
                });
              },
            },
            {
              pattern: /^1\.$/,
              transform: () => {
                removeMatchedPrefix(2);
                const selection = $getSelection();
                if (!$isRangeSelection(selection)) return;

                $setBlocksType(selection, () => {
                  const listNode = $createListNode("number");
                  const listItem = $createListItemNode();
                  listItem.append($createParagraphNode());
                  listNode.append(listItem);
                  return listNode;
                });
              },
            },
            {
              pattern: /^\[\]$/,
              transform: () => {
                removeMatchedPrefix(2);
                const selection = $getSelection();
                if (!$isRangeSelection(selection)) return;

                $setBlocksType(selection, () => {
                  const listNode = $createListNode("check");
                  const listItem = $createListItemNode(false);
                  listItem.append($createParagraphNode());
                  listNode.append(listItem);
                  return listNode;
                });
              },
            },
            {
              pattern: /^>$/,
              transform: () => {
                removeMatchedPrefix(1);
                const selection = $getSelection();
                $setBlocksType(selection, () => $createQuoteNode());
              },
            },
          ];

          for (const { pattern, transform } of transforms) {
            if (pattern.test(blockText)) {
              transform();
              handled = true;
              event?.preventDefault();
              break;
            }
          }
        });

        return handled;
      },
      COMMAND_PRIORITY_HIGH,
    );
  }, [editor]);

  return null;
}

export function applySlashCommand(editor: LexicalEditor, commandId: string) {
  editor.update(() => {
    const selection = $getSelection();
    if (!$isRangeSelection(selection)) return;

    const anchorNode = selection.anchor.getNode();
    const block = $getNearestBlockElementAncestorOrThrow(anchorNode);

    if ($isTextNode(anchorNode)) {
      const text = anchorNode.getTextContent();
      const slashIndex = text.lastIndexOf("/");
      if (slashIndex >= 0) {
        anchorNode.setTextContent(text.slice(0, slashIndex));
      }
    } else if (block.getTextContent() === "/") {
      block.clear();
    }

    switch (commandId) {
      case "heading-1":
        $setBlocksType(selection, () =>
          $createHeadingNode("h1" as HeadingTagType),
        );
        break;
      case "todo-list":
        $setBlocksType(selection, () => {
          const listNode = $createListNode("check");
          const listItem = $createListItemNode(false);
          listItem.append($createParagraphNode());
          listNode.append(listItem);
          return listNode;
        });
        break;
      case "code-block":
        $setBlocksType(selection, () => $createCodeNode());
        break;
      case "bulleted-list":
        $setBlocksType(selection, () => {
          const listNode = $createListNode("bullet");
          const listItem = $createListItemNode();
          listItem.append($createParagraphNode());
          listNode.append(listItem);
          return listNode;
        });
        break;
      case "quote":
        $setBlocksType(selection, () => $createQuoteNode());
        break;
      default:
        break;
    }
  });
}
