import Image from "next/image";
import Link from "next/link";
import icon from "@/public/Assets/kk-icon-no-bg.png";
import logo from "@/public/Assets/kk-no-bg.png";

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Khongkham Guest House home"
      className="shrink-0 rounded-md"
    >
      <span className={`brand-logo ${compact ? "brand-logo--icon" : ""}`}>
        <span className="brand-logo__full" aria-hidden={compact}>
          <Image
            src={logo}
            alt="Khongkham Guest House, Luang Prabang"
            sizes="180px"
            priority
          />
        </span>
        <span className="brand-logo__icon" aria-hidden={!compact}>
          <Image src={icon} alt="" sizes="100px" priority />
        </span>
      </span>
    </Link>
  );
}
