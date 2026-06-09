"use client";

import { useCallback, useEffect, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  $getSelection,
  $isRangeSelection,
  COMMAND_PRIORITY_LOW,
  KEY_ARROW_DOWN_COMMAND,
  KEY_ARROW_UP_COMMAND,
  KEY_ENTER_COMMAND,
  KEY_ESCAPE_COMMAND,
} from "lexical";
import { mergeRegister } from "@lexical/utils";
import { $getNearestBlockElementAncestorOrThrow } from "@lexical/utils";
import { SLASH_COMMANDS, type SlashCommandOption } from "@/types";
import { SlashMenu } from "@/components/editor/ui/SlashMenu";
import { applySlashCommand } from "@/components/editor/plugins/MarkdownShortcutsPlugin";

function getCaretCoordinates(): { top: number; left: number } | null {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return null;

  const range = selection.getRangeAt(0).cloneRange();
  range.collapse(true);
  const rect = range.getBoundingClientRect();

  if (rect.width === 0 && rect.height === 0) {
    const marker = document.createElement("span");
    marker.textContent = "\u200b";
    range.insertNode(marker);
    const markerRect = marker.getBoundingClientRect();
    marker.remove();
    return { top: markerRect.bottom + 8, left: markerRect.left };
  }

  return { top: rect.bottom + 8, left: rect.left };
}

function shouldOpenSlashMenu(): boolean {
  const selection = $getSelection();
  if (!$isRangeSelection(selection) || !selection.isCollapsed()) {
    return false;
  }

  const anchorNode = selection.anchor.getNode();
  const block = $getNearestBlockElementAncestorOrThrow(anchorNode);
  const text = block.getTextContent();

  if (text === "/") return true;

  if (anchorNode.getType() === "text") {
    const nodeText = anchorNode.getTextContent();
    return nodeText === "/" && selection.anchor.offset === 1;
  }

  return false;
}

export function SlashCommandPlugin() {
  const [editor] = useLexicalComposerContext();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setSelectedIndex(0);
  }, []);

  const selectOption = useCallback(
    (option: SlashCommandOption) => {
      applySlashCommand(editor, option.id);
      closeMenu();
    },
    [editor, closeMenu],
  );

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          const open = shouldOpenSlashMenu();
          setIsOpen(open);
          if (open) {
            const coords = getCaretCoordinates();
            if (coords) {
              setPosition(coords);
            }
            setSelectedIndex(0);
          }
        });
      }),
      editor.registerCommand(
        KEY_ARROW_DOWN_COMMAND,
        (event) => {
          if (!isOpen) return false;
          event?.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % SLASH_COMMANDS.length);
          return true;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        KEY_ARROW_UP_COMMAND,
        (event) => {
          if (!isOpen) return false;
          event?.preventDefault();
          setSelectedIndex(
            (prev) => (prev - 1 + SLASH_COMMANDS.length) % SLASH_COMMANDS.length,
          );
          return true;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        KEY_ENTER_COMMAND,
        (event) => {
          if (!isOpen) return false;
          event?.preventDefault();
          selectOption(SLASH_COMMANDS[selectedIndex]);
          return true;
        },
        COMMAND_PRIORITY_LOW,
      ),
      editor.registerCommand(
        KEY_ESCAPE_COMMAND,
        () => {
          if (!isOpen) return false;
          closeMenu();
          return true;
        },
        COMMAND_PRIORITY_LOW,
      ),
    );
  }, [editor, isOpen, selectedIndex, selectOption, closeMenu]);

  return (
    <SlashMenu
      isOpen={isOpen}
      position={position}
      selectedIndex={selectedIndex}
      onSelect={selectOption}
    />
  );
}
