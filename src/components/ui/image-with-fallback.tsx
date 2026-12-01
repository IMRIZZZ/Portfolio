"use client";

import { useState, useEffect, useRef } from "react";
import { TechImagePlaceholder } from "@/components/ui/image-placeholder";
import { cn } from "@/lib/utils";

/*
 * ImageWithFallback
 * -----------------
 * Tries to load a real image from /images/<name>.ext (public folder).
 * Falls back to TechImagePlaceholder mock if file is missing or fails to load.
 *
 * To replace a mock with your own photo:
 *   1. Drop your file into public/images/ (e.g. public/images/rizwan.jpg)
 *   2. Pass name="rizwan" (extension optional — tries .webp, .jpg, .jpeg, .png, .svg)
 * No code changes needed.
 */
const EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png", ".svg"];

export function ImageWithFallback({
  name,
  label = "Image",
  className = "",
  ratio = "16/9",
  alt,
}: {
  name: string;
  label?: string;
  className?: string;
  ratio?: string;
  alt?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  const [errored, setErrored] = useState(false);
  const resolved = useRef(false);

  useEffect(() => {
    if (resolved.current) return;
    resolved.current = true;

    (async () => {
      for (const ext of EXTENSIONS) {
        try {
          const res = await fetch(`/images/${name}${ext}`, { method: "HEAD" });
          if (res.ok) {
            setSrc(`/images/${name}${ext}`);
            return;
          }
        } catch {}
      }
      setSrc(null);
    })();
  }, [name]);

  // No image found -> show mock
  if (!src && !errored) {
    return <TechImagePlaceholder label={label} className={className} ratio={ratio} />;
  }

  // src is guaranteed non-null here because the mock branch returned above
  const imageSrc = src as string;

  return (
    <img
      src={imageSrc}
      alt={alt ?? label}
      className={cn("w-full h-full object-cover", "animate-fade-in", className)}
      style={{ borderRadius: "inherit" }}
      onError={() => {
        setErrored(true);
      }}
    />
  );
}
