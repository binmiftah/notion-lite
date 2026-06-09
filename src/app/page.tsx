import { Suspense } from "react";
import WorkspaceShell from "@/components/workspace/Workspace";

function PageLoadingFallback() {
  return (
    <div className="flex h-screen items-center justify-center bg-[#191919]">
      <div className="flex items-center gap-3 text-zinc-500">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-400" />
        <span className="text-sm">Loading NotionLite...</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <WorkspaceShell />
    </Suspense>
  );
}
