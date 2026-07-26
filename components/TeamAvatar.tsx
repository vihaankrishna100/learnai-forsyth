"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";

/**
 * Renders a headshot, falling back to the person's initials when the image
 * is missing or fails to load — so an absent file never shows a broken
 * image or stray alt text.
 */
export function TeamAvatar({
  name,
  image,
}: {
  name: string;
  image: string | null;
}) {
  const [failed, setFailed] = useState(false);

  if (name === "Open Position") {
    return (
      <div
        className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-5 border-2 border-dashed"
        style={{ borderColor: "var(--border-strong)", background: "rgba(139,114,255,0.05)" }}
      >
        <Plus className="w-8 h-8" style={{ color: "var(--muted)" }} />
      </div>
    );
  }

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  const showImage = image && !failed;

  return (
    <div
      className="relative w-24 h-24 rounded-full mx-auto mb-5 overflow-hidden flex items-center justify-center"
      style={{ background: "var(--brand-gradient)", border: "1px solid var(--border-strong)" }}
    >
      {showImage ? (
        <Image
          src={image}
          alt={name}
          width={96}
          height={96}
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-white text-2xl font-bold">{initials}</span>
      )}
    </div>
  );
}
