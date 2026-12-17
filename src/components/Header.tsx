"use client";

import Image from "next/image";
import Link from "next/link";
import PillNav from "@/components/react-bits/PillNav";
import { Button } from "@/components/shadcn/button";
import { salesContact } from "@/lib/sales-contact";

export default function Header({ isAbout = false }: { isAbout?: boolean }) {
    return (
        <>
            <Button asChild className="fixed top-2 left-2 z-50 -translate-y-40 focus-visible:translate-y-0">
                <a href="#conteudo">Pular para o conteúdo</a>
            </Button>
            <header className="sticky top-3 z-40 mx-auto mt-3 flex min-h-14 w-[min(calc(100%_-_2rem),82.75rem)] items-center justify-between gap-2 rounded-full border border-white/[0.08] bg-[#0B0B10]/80 px-3 py-2 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:top-4 sm:mt-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:px-4">
                <Link
                    href="/"
                    className="flex w-fit items-center gap-2 rounded-full px-1.5 py-1 font-heading text-2xl leading-none font-bold tracking-[-0.04em] text-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
                    aria-label="Code12, início"
                >
                    <Image src="/icon.png" width={24} height={28} className="h-7 w-6 object-contain" alt="" priority />
                    <span>code12</span>
                </Link>
                <PillNav
                    ariaLabel="Navegação principal"
                    linkComponent={Link}
                    items={[
                        { label: "Planos", href: isAbout ? "/#planos" : "#planos" },
                        { label: "Sobre", href: "/sobre" },
                    ]}
                    activeHref={isAbout ? "/sobre" : ""}
                    surface="none"
                    size="sm"
                    collapse="never"
                    hoverEffect="fill"
                    indicator="pill"
                    highlightColor="rgba(255, 255, 255, 0.1)"
                    highlightTextColor="#F5F5F7"
                    textColor="#9A9AA6"
                    intro={true}
                    bounce={0.22}
                />
                <Button asChild className="btn-pearl hidden h-10 justify-self-end rounded-full border-0 px-5 hover:brightness-105 sm:inline-flex">
                    <a href={salesContact()}>Pedir orçamento</a>
                </Button>
            </header>
        </>
    );
}
