// 👉 ADDED: Imports the animated background crowd component
import { CrowdBackdrop } from "../components/CrowdBackdrop";

export function AventuraLandingHero() {
  return (
    // 👉 ADDED: Full-screen container with your #e4e2dd background color
    <main
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#e4e2dd" }}
    >
      {/* 👉 ADDED: Background layer of slowly walking top-down figures */}
      <CrowdBackdrop count={28} />

      {/* 👉 ADDED: Centered horizontal AVENTURA title in bold black Anton font */}
      <h1
        className="relative z-10 select-none text-center uppercase leading-none text-black"
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(4.5rem, 16vw, 14rem)",
          letterSpacing: "0.02em",
        }}
      >
        AVENTURA
      </h1>
    </main>
  );
}