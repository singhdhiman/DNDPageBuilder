import { type ReactNode } from "react";
import { usePageBuilder } from "../../builder/context/PageBuilderContext";

interface Props {
  id: string;
  children: ReactNode;
}

export default function SectionWrapper({ id, children }: Props) {
  const {
    selectedSectionId,
    selectSection,
    deleteSection,
    duplicateSection,
    moveSection,
    mode,
  } = usePageBuilder();

  const isSelected = selectedSectionId === id;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        if (mode === "edit") selectSection(id);
      }}
    style={{
  position: "relative",
  height: "100%",
  width: "100%",
  outline: isSelected ? "2px solid #3b82f6" : "1px dashed #ddd",
  background: "#fff",
  boxSizing: "border-box",
  overflow: "hidden",
}}
    >
      {/* Toolbar */}
      {mode === "edit" && isSelected && (
        <div
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            background: "#111827",
            color: "#fff",
            borderRadius: 6,
            display: "flex",
            overflow: "hidden",
            fontSize: 12,
            zIndex: 20,
          }}
        >
          <Action onClick={() => moveSection(id, "up")}>↑</Action>
          <Action onClick={() => moveSection(id, "down")}>↓</Action>
          <Action onClick={() => duplicateSection(id)}>⧉</Action>
          <Action onClick={() => deleteSection(id)}>🗑</Action>
        </div>
      )}

      {/* Content */}
      <div   style={{
    height: "100%",
    width: "100%",
    pointerEvents: "auto",
  }}>
        {children}
      </div>
    </div>
  );
}


function Action({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      style={{
        padding: "6px 10px",
        cursor: "pointer",
        borderRight: "1px solid #374151",
        userSelect: "none",
      }}
    >
      {children}
    </div>
  );
}
