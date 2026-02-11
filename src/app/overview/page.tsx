"use client";

import AuthGuard from "@/components/AuthGuard";
import PageNav from "@/components/PageNav";

export default function OverviewPage() {
  return (
    <AuthGuard>
      <PageNav currentPage="overview" />
      <iframe
        src="/content/overview.html"
        style={{
          width: "100%",
          height: "calc(100vh - 48px)",
          marginTop: 48,
          border: "none",
          background: "#0a0a0f",
          display: "block",
        }}
      />
    </AuthGuard>
  );
}
