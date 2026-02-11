"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

const PASSWORD = "0808";

export default function LoginPage() {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleCheck = (input: string) => {
    if (input === PASSWORD) {
      sessionStorage.setItem("aena_auth", "true");
      router.push("/overview");
    } else {
      setError(true);
      setValue("");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v.length <= 4) {
      setValue(v);
      setError(false);
      if (v.length === 4) {
        handleCheck(v);
      }
    }
  };

  const handleSubmit = () => {
    handleCheck(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleCheck(value);
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#09090B",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#71717A",
          }}
        >
          STEP AI
        </div>
        <div
          style={{
            width: 32,
            height: 1,
            background: "#27272A",
            margin: "16px auto",
          }}
        />
      </div>

      {/* Title */}
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 400,
            color: "#A1A1AA",
            letterSpacing: "0.05em",
          }}
        >
          보안 문서
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "#FAFAFA",
            marginTop: 4,
          }}
        >
          AENA 보안 문서
        </div>
      </div>

      {/* Password input */}
      <div style={{ marginTop: 48, textAlign: "center" }}>
        <input
          ref={inputRef}
          type="password"
          maxLength={4}
          placeholder="••••"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          style={{
            width: 200,
            textAlign: "center",
            background: "transparent",
            border: "none",
            borderBottom: "1px solid #27272A",
            color: "#FAFAFA",
            fontSize: 18,
            letterSpacing: "0.3em",
            outline: "none",
            paddingBottom: 8,
            fontFamily: "inherit",
          }}
          onFocus={(e) =>
            (e.currentTarget.style.borderBottomColor = "#52525B")
          }
          onBlur={(e) =>
            (e.currentTarget.style.borderBottomColor = "#27272A")
          }
        />
        <div
          style={{
            fontSize: 10,
            color: "#52525B",
            marginTop: 12,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Access Code
        </div>
      </div>

      {/* Enter button */}
      <button
        onClick={handleSubmit}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#52525B";
          e.currentTarget.style.color = "#A1A1AA";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#27272A";
          e.currentTarget.style.color = "#71717A";
        }}
        style={{
          marginTop: 40,
          fontSize: 11,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          background: "transparent",
          border: "1px solid #27272A",
          color: "#71717A",
          padding: "10px 40px",
          borderRadius: 2,
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        ENTER
      </button>

      {/* Error */}
      {error && (
        <div
          style={{
            color: "#EF4444",
            fontSize: 12,
            marginTop: 20,
          }}
        >
          인증에 실패했습니다
        </div>
      )}

      {/* Footer */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          fontSize: 10,
          color: "#3F3F46",
        }}
      >
        Confidential &amp; Proprietary
      </div>
    </div>
  );
}
