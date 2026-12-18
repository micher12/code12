import { Badge } from "@/components/shadcn/badge";
import { cn } from "@/lib/utils";

type Month = { label: string; dateTime: string };

type Experience = {
    role: string;
    company: string;
    start: Month;
    end?: Month;
    description: string;
};

const experiences: Experience[] = [
    {
        role: "Analista de Desenvolvimento",
        company: "AGL Solutions",
        start: { label: "nov. 2026", dateTime: "2026-11" },
        description: "Desenvolvo aplicações web com React, Next.js e TypeScript integradas a APIs REST. Aplico arquitetura limpa, versionamento com Git e práticas de integração e entrega contínuas.",
    },
    {
        role: "Jovem Aprendiz em Desenvolvimento Full Stack",
        company: "Tahto",
        start: { label: "mar. 2026", dateTime: "2026-03" },
        end: { label: "nov. 2026", dateTime: "2026-11" },
        description: "Desenvolvi interfaces para o Hub Central, que reúne as aplicações internas da Tahto. Integrei APIs em Java e Spring Boot com PostgreSQL e participei de deploys e correções em sistemas internos.",
    },
    {
        role: "Jovem Aprendiz em Segurança da Informação e IAM",
        company: "Tahto",
        start: { label: "ago. 2025", dateTime: "2025-08" },
        end: { label: "mar. 2026", dateTime: "2026-03" },
        description: "Analisei solicitações e revisei permissões de acesso. Apoiei auditorias alinhadas aos controles SOX e preparei relatórios de acesso e análises de risco.",
    },
    {
        role: "Desenvolvedor Full Stack Freelancer",
        company: "Projetos independentes",
        start: { label: "fev. 2022", dateTime: "2022-02" },
        end: { label: "jun. 2025", dateTime: "2025-06" },
        description: "Desenvolvi sites e sistemas do levantamento de requisitos à publicação. Integrei APIs e bancos de dados e implementei recursos de IA com a API Gemini, como transcrição de áudio e geração de embeddings.",
    },
];

export default function Experiencia() {
    return (
        <section id="experiencia" className="scroll-mt-24 border-b py-14 md:py-20" aria-labelledby="experience-title">
            <div className="site-container">
                <h2 id="experience-title" className="text-3xl leading-tight sm:text-4xl md:text-5xl">
                    Experiência profissional
                </h2>

                <ol role="list" className="mt-8 max-w-5xl md:mt-11">
                    {experiences.map(({ role, company, start, end, description }) => (
                        <li key={start.dateTime} className="group grid grid-cols-[0.875rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[10.5rem_0.875rem_minmax(0,1fr)] sm:gap-x-5">
                            <div aria-hidden="true" className="relative col-start-1 row-span-2 row-start-1 flex justify-center sm:col-start-2 sm:row-span-1">
                                <span className="absolute top-3.5 -bottom-3.5 w-px bg-white/15 group-last:hidden" />
                                <span className={cn("absolute top-2.5 grid size-2.5 rounded-full ring-4 ring-background", end ? "bg-muted-foreground" : "bg-green-300")}>
                                    {!end && <span className="size-full rounded-full bg-green-300 motion-safe:animate-ping" />}
                                </span>
                            </div>

                            <p className="col-start-2 row-start-1 pt-1 text-sm leading-6 text-muted-foreground sm:col-start-1 sm:text-right">
                                {!end && "Desde "}
                                <time dateTime={start.dateTime} className="whitespace-nowrap">{start.label}</time>
                                {end && <>{" a "}<time dateTime={end.dateTime} className="whitespace-nowrap">{end.label}</time></>}
                            </p>

                            <div className="col-start-2 row-start-2 pt-1 pb-7 group-last:pb-0 sm:col-start-3 sm:row-start-1 sm:pt-0 sm:pb-9">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                    <h3 className="text-xl leading-snug font-semibold tracking-tight md:text-2xl">{role}</h3>
                                    {!end && (
                                        <Badge variant="outline" className="rounded-full border-green-300/25 bg-green-300/10 font-medium text-green-300">
                                            Cargo atual
                                        </Badge>
                                    )}
                                </div>
                                <p className="mt-1 text-sm font-medium text-brand-teal">{company}</p>
                                <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
