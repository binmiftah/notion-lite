"use client";

import { useDocumentStore } from "@/hooks/useDocumentStore";

function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function Sidebar() {
  const {
    workspace,
    activeDocument,
    sidebarCollapsed,
    setSidebarCollapsed,
    selectDocument,
    createDocument,
    deleteDocument,
  } = useDocumentStore();

  if (sidebarCollapsed) {
    return (
      <aside className="flex w-12 shrink-0 flex-col border-r border-zinc-800 bg-[#202020]">
        <button
          type="button"
          onClick={() => setSidebarCollapsed(false)}
          className="flex h-12 items-center justify-center text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
          aria-label="Expand sidebar"
          title="Expand sidebar"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={createDocument}
          className="flex h-12 items-center justify-center text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
          aria-label="New page"
          title="New page"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </aside>
    );
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-zinc-800 bg-[#202020]">
      <div className="flex h-12 items-center justify-between border-b border-zinc-800 px-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">📝</span>
          <span className="text-sm font-semibold text-zinc-100">NotionLite</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarCollapsed(true)}
          className="rounded-md p-1.5 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      </div>

      <div className="p-2">
        <button
          type="button"
          onClick={createDocument}
          className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          New Page
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 pb-4">
        <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-zinc-600">
          Pages
        </p>
        <ul className="space-y-0.5">
          {workspace.documents.map((doc) => {
            const isActive = doc.id === activeDocument.id;
            return (
              <li key={doc.id} className="group relative">
                <button
                  type="button"
                  onClick={() => selectDocument(doc.id)}
                  className={`flex w-full items-start gap-2 rounded-md px-2 py-2 text-left transition-colors ${
                    isActive
                      ? "bg-zinc-800 text-zinc-50"
                      : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-200"
                  }`}
                >
                  <span className="mt-0.5 shrink-0 text-sm">📄</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm">{doc.title}</span>
                    <span className="block text-xs text-zinc-600">
                      {formatRelativeTime(doc.updatedAt)}
                    </span>
                  </span>
                </button>
                {workspace.documents.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteDocument(doc.id)}
                    className="absolute right-1 top-1/2 hidden -translate-y-1/2 rounded p-1 text-zinc-600 transition-colors hover:bg-zinc-700 hover:text-red-400 group-hover:block"
                    aria-label={`Delete ${doc.title}`}
                    title="Delete page"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
