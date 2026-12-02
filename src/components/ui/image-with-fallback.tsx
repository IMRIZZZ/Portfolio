"use client";
import { useState } from "react";
import { TechImagePlaceholder } from "@/components/ui/image-placeholder";
import { cn } from "@/lib/utils";
const EXTENSIONS = [".svg", ".webp", ".jpg", ".jpeg", ".png"];
export function ImageWithFallback({ name, label = "Image", className = "", ratio = "16/9", alt }: { name: string; label?: string; className?: string; ratio?: string; alt?: string }) {
  const [index, setIndex] = useState(0);
  if (index >= EXTENSIONS.length) return <TechImagePlaceholder label={label} className={className} ratio={ratio} />;
  return <img src={`/images/${name}${EXTENSIONS[index]}`} alt={alt ?? label} className={cn("w-full h-full object-cover", className)} style={{ borderRadius: "inherit" }} onError={() => setIndex((i) => i + 1)} />;
}
