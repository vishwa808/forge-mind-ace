"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  compact?: boolean;
  size?: LogoSize;
  className?: string;
  testId?: string;
}

const logoAsset = "/asi-approved-logo.png";

const sizeMap: Record<LogoSize, string> = {
  sm: "h-11 w-[7rem] sm:h-12 sm:w-[8rem]",
  md: "h-14 w-[8.5rem] sm:h-16 sm:w-[10rem]",
  lg: "h-20 w-[10rem] sm:h-24 sm:w-[12rem]",
};

const buildTransparentLogo = (image: HTMLImageElement) => {
  const source = document.createElement("canvas");
  source.width = image.naturalWidth;
  source.height = image.naturalHeight;
  const sourceContext = source.getContext("2d");
  if (!sourceContext) return null;

  sourceContext.drawImage(image, 0, 0);
  const pixels = sourceContext.getImageData(0, 0, source.width, source.height);
  let minX = source.width;
  let minY = source.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const index = (y * source.width + x) * 4;
      const red = pixels.data[index];
      const green = pixels.data[index + 1];
      const blue = pixels.data[index + 2];
      const alpha = pixels.data[index + 3];
      const isWhiteBackground = red > 245 && green > 245 && blue > 245;
      const isArtwork = alpha > 0 && !isWhiteBackground;

      if (isWhiteBackground) pixels.data[index + 3] = 0;

      if (isArtwork) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  sourceContext.putImageData(pixels, 0, 0);

  if (maxX < minX || maxY < minY) return null;

  const padding = Math.round(Math.max(maxX - minX, maxY - minY) * 0.025);
  const cropX = Math.max(0, minX - padding);
  const cropY = Math.max(0, minY - padding);
  const cropWidth = Math.min(source.width - cropX, maxX - minX + padding * 2 + 1);
  const cropHeight = Math.min(source.height - cropY, maxY - minY + padding * 2 + 1);
  const cropped = document.createElement("canvas");
  cropped.width = cropWidth;
  cropped.height = cropHeight;
  cropped.getContext("2d")?.drawImage(
    source,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    cropWidth,
    cropHeight
  );

  return cropped.toDataURL("image/png");
};

export const Logo = ({ compact = false, size = "md", className, testId }: LogoProps) => {
  const [presentationSrc, setPresentationSrc] = useState<string | null>(null);

  useEffect(() => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => setPresentationSrc(buildTransparentLogo(image));
    image.src = logoAsset;
  }, []);

  return (
    <a
      href="/"
      className={cn(
        "group inline-flex min-w-0 items-center overflow-hidden",
        "transition-transform duration-300 hover:scale-[1.02]",
        sizeMap[size],
        compact && "sm:w-[10rem]",
        className
      )}
      aria-label="A Square Innovations home"
    >
      <img
        src={presentationSrc ?? logoAsset}
        alt="A² Innovations"
        width={1800}
        height={900}
        decoding="async"
        loading={size === "lg" ? "lazy" : "eager"}
        className={cn(
          "block h-full w-full object-contain object-center transition-opacity duration-200",
          "group-hover:scale-[1.02]",
          presentationSrc ? "opacity-100" : "opacity-0"
        )}
        data-testid={testId}
      />
    </a>
  );
};
