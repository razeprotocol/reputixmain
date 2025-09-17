import React from "react";

const Pill: React.FC<{ children: React.ReactNode; active?: boolean }> = ({
  children,
  active,
}) => {
  const bg = active ? "#212528" : "var(--secondary)";
  const color = active ? "white" : "var(--foreground)";
  const boxShadow = active ? "0 6px 18px rgba(33,37,40,0.08)" : "none";
  return (
    <div
      role="button"
      tabIndex={0}
      className="px-5 py-2 flex items-center text-center justify-center rounded-full text-md"
      style={{
        background: bg,
        color,
        boxShadow,
        border: active ? "none" : "1px solid rgba(0,0,0,0.04)",
      }}
    >
      {children}
    </div>
  );
};

export default function Pills() {
  return (
    <>
      <h4
        className="px-4 text-lg font-semibold mb-4"
        style={{ color: "var(--foreground)" }}
      >
        Your Listed Events
      </h4>
      <div className="px-4 flex gap-3 overflow-x-auto pb-3 mb-4 mt-4">
        <Pill active>All</Pill>
        <Pill>Upcoming</Pill>
        <Pill>Applied</Pill>
      </div>
    </>
  );
}
