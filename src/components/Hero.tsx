"use client";

import { ArrowDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { BlurHeading, CornerLightRays, SpecularAction, useReducedMotion } from "@/components/SalesEffects";
import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/shadcn/button";

type Line = { type: "cmd" | "ok"; text: string };

const LINES: Line[] = [
    { type: "cmd", text: "code12.init({ role: 'fullstack' })" },
    { type: "ok", text: "stack → Next.js · React · TypeScript" },
    { type: "ok", text: "api   → Node.js · Spring Boot" },
    { type: "ok", text: "data  → PostgreSQL · DynamoDB" },
    { type: "ok", text: "ai    → Gemini · busca semântica" },
];

const STACK = [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Tailwind CSS",
    "Python",
    "Java",
    "Spring Boot",
    "PHP",
    "PostgreSQL",
    "MySQL",
    "DynamoDB",
    "Firebase",
    "Cloudflare D1",
];

const stackLogos: LogoItem[] = STACK.map((tech) => ({
    node: (
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0B0B10]/90 px-4 py-1.5 font-code text-xs text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground">
            <span className="size-1.5 rounded-full bg-brand-teal/80" aria-hidden="true" />
            {tech}
        </span>
    ),
    ariaLabel: tech,
}));

const socials = [
    { icon: FaGithub, href: "https://github.com/micher12", label: "GitHub" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/michel-alves-dev/", label: "LinkedIn" },
    { icon: Mail, href: "mailto:contatocode12@gmail.com", label: "E-mail" },
];

export default function Hero() {
    const reduceMotion = useReducedMotion();
    const [typed, setTyped] = useState<Line[]>([]);
    const [done, setDone] = useState(false);
    const terminalLines = reduceMotion ? LINES : typed;
    const terminalDone = reduceMotion || done;

    useEffect(() => {
        if (reduceMotion) return;

        let li = 0;
        let ci = 0;
        let timer: ReturnType<typeof setTimeout>;

        const next = () => {
            if (li >= LINES.length) {
                setDone(true);
                return;
            }
            const line = LINES[li];
            if (ci < line.text.length) {
                ci++;
                const snapshot = { ...line, text: line.text.slice(0, ci) };
                const currentIndex = li;
                setTyped((prev) => {
                    const copy = prev.slice(0, currentIndex);
                    copy.push(snapshot);
                    return copy;
                });
                timer = setTimeout(next, 14 + Math.random() * 18);
            } else {
                li++;
                ci = 0;
                timer = setTimeout(next, 160);
            }
        };

        timer = setTimeout(() => {
            setTyped([]);
            setDone(false);
            next();
        }, 250);
        return () => clearTimeout(timer);
    }, [reduceMotion]);

    return (
        <section className="relative isolate overflow-hidden pt-14 pb-12 md:pt-20 md:pb-16" aria-labelledby="about-title">
            <CornerLightRays raysOrigin="top-right" opacity={0.38} />
            <div
                aria-hidden="true"
                className="bg-obsidian-grid pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 mask-[linear-gradient(to_top,black_0%,transparent_85%)]"
            />

            <div className="site-container grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
                <div>
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0B0B10]/85 px-4 py-1.5 backdrop-blur-md">
                        <span className="size-1.5 rounded-full bg-brand-teal" aria-hidden="true" />
                        <ShinyText
                            text="Disponível para novos projetos"
                            color="#9A9AA6"
                            shineColor="#FFFFFF"
                            speed={2.8}
                            className="text-xs font-medium tracking-wide"
                        />
                    </div>

                    <BlurHeading
                        as="h1"
                        id="about-title"
                        text="Ideias viram código,"
                        accentText="código vira experiência."
                        trigger="load"
                        className="max-w-[18ch] text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.03]"
                    />

                    <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-muted-foreground md:text-lg">
                        Sou Michel, desenvolvedor full stack e bacharel em Ciência da Computação pela UNIP. Hoje atuo como Analista de Desenvolvimento na AGL Solutions, criando aplicações web e integrando interfaces, APIs e bancos de dados.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Magnet padding={44} magnetStrength={4} scale={1.02}>
                            <Button asChild size="lg" className="btn-pearl h-12 rounded-full border-0 px-7 hover:brightness-105">
                                <a href="#projetos" className="gap-2">
                                    Ver projetos
                                    <ArrowDown size={16} aria-hidden="true" />
                                </a>
                            </Button>
                        </Magnet>
                        <SpecularAction href="#contato">
                            Contato
                        </SpecularAction>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                        {socials.map(({ icon: Icon, href, label }) => (
                            <Button
                                key={label}
                                asChild
                                variant="outline"
                                size="sm"
                                className="h-9 rounded-full border-white/[0.09] bg-white/[0.03] px-3.5 text-xs text-muted-foreground hover:border-white/20 hover:bg-white/[0.08] hover:text-foreground"
                            >
                                <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer" className="gap-1.5">
                                    <Icon size={14} aria-hidden="true" />
                                    {label}
                                </a>
                            </Button>
                        ))}
                    </div>
                </div>

                <SpotlightCard
                    className="corner-glow rounded-3xl! border border-white/[0.09] bg-[#0B0B10]! p-0! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]!"
                    spotlightColor="rgba(154, 223, 216, 0.22)"
                    spotlightSize={320}
                    intensity={0.22}
                    borderGlow={0.8}
                    flare={true}
                >
                    <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                        <div className="flex items-center gap-2" aria-hidden="true">
                            <span className="size-2.5 rounded-full bg-white/15" />
                            <span className="size-2.5 rounded-full bg-white/15" />
                            <span className="size-2.5 rounded-full bg-white/15" />
                        </div>
                        <code className="font-code text-xs text-muted-foreground">code12/build.ts</code>
                        <span className="font-code text-[11px] text-brand-teal/85">{terminalDone ? "ready" : "running"}</span>
                    </div>
                    <div className="min-h-[14.5rem] p-6 font-code text-xs leading-relaxed sm:text-sm" aria-label="Resumo técnico da stack Code12">
                        <ul className="grid gap-2.5">
                            {terminalLines.map((line, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                    <span className={line.type === "cmd" ? "text-foreground/70" : "text-brand-teal"}>
                                        {line.type === "cmd" ? ">" : "✓"}
                                    </span>
                                    <span className={line.type === "cmd" ? "text-foreground" : "text-brand-teal/90"}>{line.text}</span>
                                </li>
                            ))}
                            {!terminalDone && (
                                <li aria-hidden="true" className="inline-block h-4 w-2 animate-pulse bg-brand-teal/80" />
                            )}
                        </ul>
                        {terminalDone && (
                            <p className="mt-5 border-t border-white/[0.07] pt-4 text-xs text-muted-foreground">
                                <span className="text-brand-teal">$</span> Pronto para transformar seu projeto em produção.
                            </p>
                        )}
                    </div>
                </SpotlightCard>
            </div>

            <div className="site-container mt-12 border-t border-white/[0.06] pt-8">
                <LogoLoop
                    logos={stackLogos}
                    speed={48}
                    direction="left"
                    gap={14}
                    pauseOnHover={true}
                    fadeOut={true}
                    fadeOutColor="#050507"
                    ariaLabel="Tecnologias utilizadas pela Code12"
                />
            </div>
        </section>
    );
}
