import { GraduationCap } from "lucide-react";
import { BlurHeading, Reveal, SparkleDivider } from "@/components/SalesEffects";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shadcn/avatar";

const technologies = [
    ["Front-end", "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, shadcn/ui e Bootstrap"],
    ["Back-end e APIs", "Node.js, Java, Spring Boot, Python, PHP e APIs REST"],
    ["Bancos de dados", "PostgreSQL, MySQL, SQLite, Cloudflare D1, DynamoDB e Firebase"],
    ["Infraestrutura e entregas", "Git, GitHub, SVN, Docker, CI/CD, AWS, Vercel e IIS"],
    ["Inteligência artificial", "API Gemini, LLMs, processamento de linguagem natural, busca semântica e agentes de IA"],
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
                            <p className="mt-1 text-sm font-medium text-brand-teal">
                                Desenvolvedor full stack
                            </p>
                            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">
                                Desenvolvo aplicações web de ponta a ponta, com experiência em sistemas corporativos, projetos independentes e integração de recursos de IA.
                            </p>
                            <SparkleDivider className="my-5 w-full" />
                            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                                <GraduationCap size={18} className="text-brand-teal" aria-hidden="true" />
                                <p className="text-sm font-medium text-foreground">Bacharelado em Ciência da Computação</p>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground">Universidade Paulista (UNIP), concluído em 2026</p>
                        </SpotlightCard>
                    </Reveal>

                    <Reveal delay={0.12} className="flex">
                        <SpotlightCard
                            className="corner-glow flex w-full flex-col rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-7! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]! sm:p-8!"
                            spotlightColor="rgba(154, 223, 216, 0.18)"
                            spotlightSize={340}
                            intensity={0.18}
                            borderGlow={0.75}
                            flare={true}
                        >
                            <h3 className="mb-5 text-xl text-foreground">Competências técnicas</h3>
                            <dl className="divide-y">
                                {technologies.map(([area, skills]) => (
                                    <div key={area} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)] sm:gap-4">
                                        <dt className="text-sm leading-relaxed font-medium text-foreground/90">{area}</dt>
                                        <dd className="text-sm leading-relaxed text-muted-foreground">{skills}</dd>
                                    </div>
                                ))}
                            </dl>
                        </SpotlightCard>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
