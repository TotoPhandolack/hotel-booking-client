import Image from "next/image";
import Link from "next/link";
import logo from "@/public/Assets/kk-no-bg.png";

export default function BrandLogo() {
  return (
    <Link href="/" aria-label="Khongkham Guest House home" className="shrink-0 rounded-md">
      <span className="brand-logo">
        <Image src={logo} alt="Khongkham Guest House, Luang Prabang" sizes="180px" priority />
      </span>
    </Link>
  );
}
