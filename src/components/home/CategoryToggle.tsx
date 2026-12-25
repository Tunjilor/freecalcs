"use client";
import { useState } from "react";

// Shows or hides a category's extra cards. The cards are already in the static
// HTML; this only flips a data attribute that the homepage CSS reads.
export default function CategoryToggle({ gridId, total, label }: { gridId: string; total: number; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      className="cat-toggle"
      aria-expanded={open}
      aria-controls={gridId}
      onClick={() => {
        document.getElementById(gridId)?.toggleAttribute("data-expanded", !open);
        setOpen(!open);
      }}
    >
      {open ? "Show fewer" : `View all ${total} ${label.toLowerCase()} calculators`}
    </button>
  );
}
