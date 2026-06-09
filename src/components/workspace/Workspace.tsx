"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import type { SerializedEditorState } from "lexical";
import { DocumentStoreProvider, useDocumentStore } from "@/hooks/useDocumentStore";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { NotionEditor } from "@/components/editor/NotionEditor";

function EditorLoadingFallback() {
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="flex items-center gap-3 text-zinc-500">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-400" />
        <span className="text-sm">Loading editor...</span>
      </div>
    </div>
  );
}

function DocumentTitleInput() {
  const { activeDocument, updateDocumentTitle } = useDocumentStore();
  const [title, setTitle] = useState(activeDocument.title);

  useEffect(() => {
    setTitle(activeDocument.title);
  }, [activeDocument.id, activeDocument.title]);

  return (
    <input
      type="text"
      value={title}
      onChange={(event) => setTitle(event.target.value)}
      onBlur={() => updateDocumentTitle(activeDocument.id, title)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.currentTarget.blur();
        }
      }}
      className="mb-6 w-full bg-transparent text-4xl font-bold text-zinc-50 outline-none placeholder:text-zinc-600"
      placeholder="Untitled"
      aria-label="Page title"
    />
  );
}

function WorkspaceContent() {
  const { activeDocument, updateDocumentContent } = useDocumentStore();

  const handleSave = useCallback(
    (documentId: string, content: SerializedEditorState) => {
      updateDocumentContent(documentId, content);
    },
    [updateDocumentContent],
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#191919] text-zinc-100">
      <Sidebar />
      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-12 shrink-0 items-center border-b border-zinc-800 px-6">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <span>{activeDocument.title}</span>
            <span className="text-zinc-700">/</span>
            <span className="text-zinc-600">Auto-saved locally</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-16 py-10">
            <DocumentTitleInput />
            <Suspense fallback={<EditorLoadingFallback />}>
              <NotionEditor
                key={activeDocument.id}
                documentId={activeDocument.id}
                initialContent={activeDocument.content}
                onSave={handleSave}
              />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}

export function Workspace() {
  return (
    <DocumentStoreProvider>
      <WorkspaceContent />
    </DocumentStoreProvider>
  );
}

function WorkspaceShell() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center bg-[#191919] text-zinc-500">
          <EditorLoadingFallback />
        </div>
      }
    >
      <Workspace />
    </Suspense>
  );
}

export default WorkspaceShell;
