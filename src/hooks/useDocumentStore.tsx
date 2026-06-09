"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SerializedEditorState } from "lexical";
import { v4 as uuidv4 } from "uuid";
import { STORAGE_KEY } from "@/lib/constants";
import { createEmptyEditorState } from "@/lib/editor/initialState";
import {
  DEFAULT_DOCUMENT_TITLE,
  type DocumentPage,
  type WorkspaceData,
} from "@/types";

function createDocument(title = DEFAULT_DOCUMENT_TITLE): DocumentPage {
  return {
    id: uuidv4(),
    title,
    content: createEmptyEditorState(),
    updatedAt: Date.now(),
  };
}

function createDefaultWorkspace(): WorkspaceData {
  const firstDocument = createDocument("Welcome to NotionLite");
  return {
    documents: [firstDocument],
    activeDocumentId: firstDocument.id,
    sidebarCollapsed: false,
  };
}

function loadWorkspace(): WorkspaceData {
  if (typeof window === "undefined") {
    return createDefaultWorkspace();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return createDefaultWorkspace();
    }

    const parsed = JSON.parse(raw) as WorkspaceData;
    if (!parsed.documents?.length || !parsed.activeDocumentId) {
      return createDefaultWorkspace();
    }

    return parsed;
  } catch {
    return createDefaultWorkspace();
  }
}

interface DocumentStoreContextValue {
  workspace: WorkspaceData;
  activeDocument: DocumentPage;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  selectDocument: (id: string) => void;
  createDocument: () => void;
  updateDocumentTitle: (id: string, title: string) => void;
  updateDocumentContent: (
    id: string,
    content: SerializedEditorState,
  ) => void;
  deleteDocument: (id: string) => void;
}

const DocumentStoreContext = createContext<DocumentStoreContextValue | null>(
  null,
);

export function DocumentStoreProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<WorkspaceData>(createDefaultWorkspace);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setWorkspace(loadWorkspace());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
  }, [workspace, hydrated]);

  const activeDocument = useMemo(() => {
    return (
      workspace.documents.find((doc) => doc.id === workspace.activeDocumentId) ??
      workspace.documents[0]
    );
  }, [workspace]);

  const setSidebarCollapsed = useCallback((collapsed: boolean) => {
    setWorkspace((prev) => ({ ...prev, sidebarCollapsed: collapsed }));
  }, []);

  const selectDocument = useCallback((id: string) => {
    setWorkspace((prev) => ({ ...prev, activeDocumentId: id }));
  }, []);

  const createNewDocument = useCallback(() => {
    const doc = createDocument();
    setWorkspace((prev) => ({
      ...prev,
      documents: [doc, ...prev.documents],
      activeDocumentId: doc.id,
    }));
  }, []);

  const updateDocumentTitle = useCallback((id: string, title: string) => {
    setWorkspace((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === id
          ? { ...doc, title: title.trim() || DEFAULT_DOCUMENT_TITLE, updatedAt: Date.now() }
          : doc,
      ),
    }));
  }, []);

  const updateDocumentContent = useCallback(
    (id: string, content: SerializedEditorState) => {
      setWorkspace((prev) => ({
        ...prev,
        documents: prev.documents.map((doc) =>
          doc.id === id ? { ...doc, content, updatedAt: Date.now() } : doc,
        ),
      }));
    },
    [],
  );

  const deleteDocument = useCallback((id: string) => {
    setWorkspace((prev) => {
      if (prev.documents.length <= 1) {
        return prev;
      }

      const nextDocuments = prev.documents.filter((doc) => doc.id !== id);
      const activeDocumentId =
        prev.activeDocumentId === id
          ? nextDocuments[0].id
          : prev.activeDocumentId;

      return {
        ...prev,
        documents: nextDocuments,
        activeDocumentId,
      };
    });
  }, []);

  const value = useMemo(
    () => ({
      workspace,
      activeDocument,
      sidebarCollapsed: workspace.sidebarCollapsed,
      setSidebarCollapsed,
      selectDocument,
      createDocument: createNewDocument,
      updateDocumentTitle,
      updateDocumentContent,
      deleteDocument,
    }),
    [
      workspace,
      activeDocument,
      setSidebarCollapsed,
      selectDocument,
      createNewDocument,
      updateDocumentTitle,
      updateDocumentContent,
      deleteDocument,
    ],
  );

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#191919] text-zinc-500">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-400" />
          <span className="text-sm">Loading workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <DocumentStoreContext.Provider value={value}>
      {children}
    </DocumentStoreContext.Provider>
  );
}

export function useDocumentStore() {
  const context = useContext(DocumentStoreContext);
  if (!context) {
    throw new Error("useDocumentStore must be used within DocumentStoreProvider");
  }
  return context;
}
