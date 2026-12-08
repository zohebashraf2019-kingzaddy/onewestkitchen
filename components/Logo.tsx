import Image from "next/image";
import Link from "next/link";

export default function Logo({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <Link href="/" aria-label="One West Kitchen — home" className={`inline-flex items-center ${className}`}>
      <Image
        src={variant === "light" ? "/branding/logo-mark-light.png" : "/branding/logo-mark-dark.png"}
        alt="One West Kitchen"
        width={780}
        height={710}
        priority
        className="h-full w-auto"
      />
    </Link>
  );
}
