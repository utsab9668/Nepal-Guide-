import Image from "next/image";

interface Props {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

/**
 * Site logo — uses logo.png if available, falls back to logo.svg.
 * To use your actual logo: copy the PNG file to /public/images/nepal-guide-logo-high-resolution.png
 */
export default function Logo({ className = "h-20 w-auto", width = 300, height = 112, priority = false }: Props) {
  return (
    <Image
      src="/images/nepal-guide-logo-high-resolution.png"
      alt="Nepal Guide Treks & Expedition (P) Ltd."
      width={width}
      height={height}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}
