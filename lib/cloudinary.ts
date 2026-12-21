"use client";

import type { ImageLoaderProps } from "next/image";

// Keep the original URL in catalogue data and metadata. Only change browser images.
export default function cloudinary({ src, width }: ImageLoaderProps) {
  return src.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/,
    `$1f_auto,q_auto,c_limit,w_${width}/`,
  );
}
