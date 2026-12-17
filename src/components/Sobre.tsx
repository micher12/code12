"use client";

import { motion } from "motion/react";
import { BlurHeading, Reveal, SparkleDivider } from "@/components/SalesEffects";
import CountUp from "@/components/react-bits/CountUp";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shadcn/avatar";

const technologies = [
    ["JavaScript / TypeScript", 96],
    ["Next.js", 90],
    ["React", 78],
    ["Java", 80],
    ["PHP", 75],
    ["Python", 75],
    ["HTML / CSS", 100],
    ["Tailwind CSS", 95],
    ["SQL", 98],
    ["Firebase", 95],
    ["DynamoDB", 80],
    ["Cloudflare D1", 95],
] as const;

export default function Sobre() {
    return (
        <section id="tecnologias" className="scroll-mt-24 border-y border-white/[0.06] bg-[#08080C] py-14 md:py-22" aria-labelledby="technology-title">
            <div className="site-container">
                <BlurHeading
                    as="h2"
                    id="technology-title"
                    text="Sobre mim &"
                    accentText="tecnologias."
                    trigger="view"
                    inlineAccent
                    className="text-4xl leading-tight md:text-5xl"
                />

                <div className="mt-9 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
                    <Reveal className="flex">
                        <SpotlightCard
                            className="corner-glow flex w-full flex-col items-center rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-8! text-center shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]!"
                            spotlightColor="rgba(226, 234, 248, 0.2)"
                            spotlightSize={300}
                            intensity={0.2}
                            borderGlow={0.8}
                            flare={true}
                        >
                            <Avatar className="size-32 border border-white/[0.15] ring-4 ring-white/[0.04]">
                                <AvatarImage src="/perfil.jpg" alt="Retrato de Michel Alves da Silva" className="object-cover" />
                                <AvatarFallback>MS</AvatarFallback>
                            </Avatar>
                            <h3 className="mt-5 font-serif text-3xl leading-tight font-normal italic text-[#F2F2F7]">
                                Michel Alves da Silva
                            </h3>
                            <p className="mt-1 font-code text-xs tracking-wider text-brand-teal uppercase">
                                Desenvolvedor FullStack
                            </p>
                            <SparkleDivider className="my-5 w-full" />
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                Especializado em WebApps completos, responsivos e com back-end totalmente integrado. Atualmente atuo como freelancer desenvolvendo sites e sistemas do zero ao deploy.
                            </p>
                        </SpotlightCard>
                    </Reveal>

                    <Reveal delay={0.12} className="flex">
                        <SpotlightCard
                            className="corner-glow flex w-full flex-col justify-between rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-7! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]! sm:p-8!"
                            spotlightColor="rgba(154, 223, 216, 0.18)"
                            spotlightSize={340}
                            intensity={0.18}
                            borderGlow={0.75}
                            flare={true}
                        >
                            <div className="mb-6 flex items-baseline justify-between gap-2">
                                <h3 className="text-xl text-foreground">Stack & proficiência</h3>
                                <span className="font-code text-xs text-muted-foreground">12 tecnologias</span>
                            </div>
                            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                                {technologies.map(([name, level], index) => (
                                    <li key={name}>
                                        <div className="mb-2 flex items-baseline justify-between gap-2 text-sm">
                                            <span className="font-medium text-foreground/90">{name}</span>
                                            <span className="font-code text-xs text-brand-teal tabular-nums">
                                                <CountUp to={level} suffix="%" duration={1.1} delay={index * 0.04} trigger="view" />
                                            </span>
                                        </div>
                                        <div
                                            role="progressbar"
                                            aria-label={name}
                                            aria-valuenow={level}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]"
                                        >
                                            <motion.div
                                                initial={{ scaleX: 0 }}
                                                whileInView={{ scaleX: level / 100 }}
                                                viewport={{ once: true, amount: 0.3 }}
                                                transition={{
                                                    duration: 0.85,
                                                    delay: index * 0.04,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="h-full w-full origin-left rounded-full bg-linear-to-r from-white/50 via-[#D6E6EA] to-brand-teal"
                                            />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </SpotlightCard>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
