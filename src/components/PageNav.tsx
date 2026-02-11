"use client";

import { useRouter } from "next/navigation";

interface PageNavProps {
  currentPage: "overview" | "architecture";
}

export default function PageNav({ currentPage }: PageNavProps) {
  const router = useRouter();

  const handleExit = () => {
    sessionStorage.clear();
    router.push("/");
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: 48,
        background: "#09090B",
        borderBottom: "1px solid #27272A",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      {/* Left — Exit */}
      <button
        onClick={handleExit}
        style={{
          background: "none",
          border: "none",
          color: "#71717A",
          fontSize: 12,
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        ← 나가기
      </button>

      {/* Center — Current page title */}
      <span
        style={{
          color: "#A1A1AA",
          fontSize: 12,
          letterSpacing: "0.05em",
        }}
      >
        {currentPage === "overview" ? "서비스 오버뷰" : "아키텍처 분석"}
      </span>

      {/* Right — Page switch */}
      {currentPage === "overview" ? (
        <button
          onClick={() => router.push("/architecture")}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#A1A1AA")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
          style={{
            background: "none",
            border: "none",
            color: "#71717A",
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          아키텍처 →
        </button>
      ) : (
        <button
          onClick={() => router.push("/overview")}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#A1A1AA")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
          style={{
            background: "none",
            border: "none",
            color: "#71717A",
            fontSize: 12,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          ← 오버뷰
        </button>
      )}
    </nav>
  );
}
