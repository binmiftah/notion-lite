"use client";

import { SLASH_COMMANDS, type SlashCommandOption } from "@/types";

interface SlashMenuProps {
  isOpen: boolean;
  position: { top: number; left: number };
  selectedIndex: number;
  onSelect: (option: SlashCommandOption) => void;
}

export function SlashMenu({
  isOpen,
  position,
  selectedIndex,
  onSelect,
}: SlashMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="slash-menu fixed z-50 min-w-[280px] overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/40 animate-in fade-in duration-150"
      style={{ top: position.top, left: position.left }}
      role="listbox"
      aria-label="Block commands"
    >
      <div className="border-b border-zinc-800 px-3 py-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
        Basic blocks
      </div>
      <ul className="max-h-72 overflow-y-auto py-1">
        {SLASH_COMMANDS.map((option, index) => (
          <li key={option.id}>
            <button
              type="button"
              role="option"
              aria-selected={index === selectedIndex}
              className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${
                index === selectedIndex
                  ? "bg-indigo-500/20 text-zinc-50"
                  : "text-zinc-300 hover:bg-zinc-800/80"
              }`}
              onMouseDown={(event) => {
                event.preventDefault();
                onSelect(option);
              }}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-zinc-700 bg-zinc-800 text-sm font-semibold text-zinc-200">
                {option.icon}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-zinc-100">
                  {option.label}
                </span>
                <span className="block truncate text-xs text-zinc-500">
                  {option.description}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
