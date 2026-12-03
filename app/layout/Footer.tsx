import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-border bg-card">
      <div className="page-shell flex flex-col items-center justify-between gap-6 py-8 text-center sm:flex-row sm:text-right">
        <BrandLogo />
        <div className="space-y-3">
          <p className="brand-eyebrow">The warmth of Lao hospitality</p>
          <p className="text-sm text-muted-foreground">Khongkham Guest House · Luang Prabang, Laos</p>
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Khongkham Guest House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
