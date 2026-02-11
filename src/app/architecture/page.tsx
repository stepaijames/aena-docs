"use client";

import AuthGuard from "@/components/AuthGuard";
import PageNav from "@/components/PageNav";

export default function ArchitecturePage() {
  return (
    <AuthGuard>
      <PageNav currentPage="architecture" />
      <iframe
        src="/content/architecture.html"
        style={{
          width: "100%",
          height: "calc(100vh - 48px)",
          marginTop: 48,
          border: "none",
          background: "#0d1117",
          display: "block",
        }}
      />
    </AuthGuard>
  );
}
