"use client";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/logo-ashwin-sheth-white.svg"
      alt="Ashwin Sheth Group"
      className={className ?? "object-contain drop-shadow-2xl h-10 md:h-16 w-auto transition-all duration-300"}
    />
  );
}