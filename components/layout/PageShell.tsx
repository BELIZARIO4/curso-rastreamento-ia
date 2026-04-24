import Link from "next/link";
import { clientConfig } from "@/config/client";

type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <main className="min-h-screen bg-[#F0EBF8] text-zinc-900">
      <header className="border-b border-black/10 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="font-bold">
            {clientConfig.brandName}
          </Link>

          <nav className="flex gap-4 text-sm">
            <Link href="/conteudo-1">Conteúdo</Link>
            <Link href="/oferta">Oferta</Link>
            <Link href="/contato">Contato</Link>
          </nav>
        </div>
      </header>

      {children}

      <footer className="border-t border-black/10 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-zinc-600">
          <span>{clientConfig.productName}</span>
          <div className="flex gap-4">
            <Link href="/politica-de-privacidade">Privacidade</Link>
            <Link href="/termos">Termos</Link>
            <Link href="/contato">Contato</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
