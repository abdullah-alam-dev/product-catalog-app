"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { PLACEHOLDER_IMAGE } from "@/lib/basePath";

type SafeImageProps = Omit<ImageProps, "src"> & { src: string };

/** next/image that swaps to a local placeholder when the remote URL fails to load. */
export default function SafeImage({ src, alt, onError, ...props }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = !src || failedSrc === src;

  return (
    <Image
      {...props}
      src={failed ? PLACEHOLDER_IMAGE : src}
      alt={alt}
      onError={(event) => {
        setFailedSrc(src);
        onError?.(event);
      }}
    />
  );
}
