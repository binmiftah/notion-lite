"use client";

import type { ReactNode } from "react";

interface FloatingToolbarProps {
  isVisible: boolean;
  position: { top: number; left: number };
  onBold: () => void;
  onItalic: () => void;
  onUnderline: () => void;
  onCode: () => void;
  onHighlight: (color: string) => void;
  activeFormats: {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    code: boolean;
  };
}

const HIGHLIGHT_COLORS = [
  { label: "Yellow", value: "#fef08a" },
  { label: "Green", value: "#bbf7d0" },
  { label: "Blue", value: "#bfdbfe" },
  { label: "Pink", value: "#fbcfe8" },
  { label: "Purple", value: "#ddd6fe" },
];

function ToolbarButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseDown={(event) => {
        event.preventDefault();
        onClick();
      }}
      className={`flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm transition-colors ${
        active
          ? "bg-indigo-500/30 text-indigo-200"
          : "text-zinc-300 hover:bg-zinc-800 hover:text-zinc-50"
      }`}
    >
      {children}
    </button>
  );
}

export function FloatingToolbar({
  isVisible,
  position,
  onBold,
  onItalic,
  onUnderline,
  onCode,
  onHighlight,
  activeFormats,
}: FloatingToolbarProps) {
  if (!isVisible) return null;

  return (
    <div
      className="floating-toolbar fixed z-50 flex items-center gap-0.5 rounded-lg border border-zinc-700 bg-zinc-900/95 p-1 shadow-xl shadow-black/40 backdrop-blur-sm animate-in fade-in duration-150"
      style={{
        top: position.top,
        left: position.left,
        transform: "translate(-50%, -100%) translateY(-8px)",
      }}
      role="toolbar"
      aria-label="Text formatting"
    >
      <ToolbarButton label="Bold" active={activeFormats.bold} onClick={onBold}>
        <span className="font-bold">B</span>
      </ToolbarButton>
      <ToolbarButton
        label="Italic"
        active={activeFormats.italic}
        onClick={onItalic}
      >
        <span className="italic">I</span>
      </ToolbarButton>
      <ToolbarButton
        label="Underline"
        active={activeFormats.underline}
        onClick={onUnderline}
      >
        <span className="underline">U</span>
      </ToolbarButton>
      <ToolbarButton label="Code" active={activeFormats.code} onClick={onCode}>
        <span className="font-mono text-xs">{`</>`}</span>
      </ToolbarButton>

      <div className="mx-1 h-5 w-px bg-zinc-700" />

      <div className="flex items-center gap-1 px-1">
        {HIGHLIGHT_COLORS.map((color) => (
          <button
            key={color.value}
            type="button"
            aria-label={`Highlight ${color.label}`}
            title={`Highlight ${color.label}`}
            onMouseDown={(event) => {
              event.preventDefault();
              onHighlight(color.value);
            }}
            className="h-5 w-5 rounded-full border border-zinc-600 transition-transform hover:scale-110"
            style={{ backgroundColor: color.value }}
          />
        ))}
      </div>
    </div>
  );
}
