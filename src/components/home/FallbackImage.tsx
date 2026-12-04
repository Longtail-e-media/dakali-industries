"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

const FALLBACK = "/fields/personal.svg";

// Same as the static site's onerror: swap to a placeholder illustration when the image fails to load.
export default function FallbackImage({ src, ...props }: Omit<ImageProps, "src"> & { src?: string }) {
  const [failed, setFailed] = useState(!src);
  return (
    <Image
      {...props}
      src={failed ? FALLBACK : src!}
      unoptimized={failed}
      onError={() => setFailed(true)}
    />
  );
}
