import Link from "next/link";
import { Button } from "@/components/shadcn/button";
import { Separator } from "@/components/shadcn/separator";

export default function Footer() {
    return (
        <footer className="bg-[#050507]">
            <Separator className="bg-white/[0.08]" />
            <div className="site-container flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-muted-foreground">
                <p>© {new Date().getFullYear()} Code12 · Desenvolvimento por Michel</p>
                <nav className="-ml-3 flex flex-wrap" aria-label="Links do rodapé">
                    <Button asChild variant="link" size="sm" className="text-muted-foreground hover:text-foreground">
                        <Link href="/">Início</Link>
                    </Button>
                    <Button asChild variant="link" size="sm" className="text-muted-foreground hover:text-foreground">
                        <Link href="/sobre">Sobre a Code12</Link>
                    </Button>
                    <Button asChild variant="link" size="sm" className="text-muted-foreground hover:text-foreground">
                        <a href="mailto:contatocode12@gmail.com">E-mail</a>
                    </Button>
                </nav>
            </div>
        </footer>
    );
}
