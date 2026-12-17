"use client";

import { CircleCheck } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal, SparkleDivider } from "@/components/SalesEffects";
import ShinyText from "@/components/react-bits/ShinyText";
import SpecularButton from "@/components/react-bits/SpecularButton";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import StarBorder from "@/components/react-bits/StarBorder";
import { Badge } from "@/components/shadcn/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/shadcn/card";
import { salesContact } from "@/lib/sales-contact";
import { cn } from "@/lib/utils";

const plans = [
    {
        name: "Sem entrada",
        tagline: "Comece sem investimento inicial.",
        price: "R$ 279",
        unit: "/mês por 12 meses",
        recurring: "R$ 0 de entrada",
        features: [
            "Mesmo escopo do Site Essencial",
            "Implantação incluída nas parcelas",
            "Prazo e condições definidos em contrato",
        ],
        button: "Quero sem entrada",
        featured: false,
    },
    {
        name: "Site Essencial",
        tagline: "Presença rápida e clara para começar.",
        price: "R$ 990",
        unit: "de implantação",
        recurring: "+ R$ 149/mês",
        features: [
            "Página única com seus serviços",
            "Botão de WhatsApp e mapa",
            "Manutenção com ajustes técnicos",
        ],
        button: "Quero o Essencial",
        featured: true,
    },
    {
        name: "Site Profissional",
        tagline: "Estrutura completa para crescer no Google.",
        price: "R$ 1.690",
        unit: "de implantação",
        recurring: "+ R$ 199/mês",
        features: [
            "Até 5 páginas e formulário",
            "Configuração básica para buscas",
            "1 pequena atualização por mês",
        ],
        button: "Quero o Profissional",
        featured: false,
    },
];

function PlanCardContent({ plan }: { plan: (typeof plans)[number] }) {
    return (
        <Card className="flex w-full flex-col gap-0 border-0 bg-transparent p-7 shadow-none">
            <CardHeader className="items-center gap-2 p-0 text-center">
                <div className="mb-1 flex min-h-6 items-center justify-center">
                    {plan.featured && (
                        <Badge
                            variant="secondary"
                            className="rounded-full border border-white/[0.14] bg-white/[0.08] px-3 py-0.5 text-xs font-medium"
                        >
                            <ShinyText text="Recomendado" color="#D4D4DE" shineColor="#FFFFFF" speed={2.6} />
                        </Badge>
                    )}
                </div>
                <h3 className="font-serif text-[2rem] leading-tight font-normal italic tracking-[-0.01em] text-[#F2F2F7]">
                    {plan.name}
                </h3>
                <p className="text-xs text-muted-foreground">{plan.tagline}</p>
                <div className="mt-3 flex flex-wrap items-baseline justify-center gap-x-2">
                    <strong className="font-heading text-4xl tracking-[-0.04em] text-foreground tabular-nums">
                        {plan.price}
                    </strong>
                    <span className="text-xs text-muted-foreground">{plan.unit}</span>
                </div>
                <p className="text-sm font-medium text-[#D6D6E2]">{plan.recurring}</p>
            </CardHeader>

            <SparkleDivider className="my-6" />

            <CardContent className="p-0">
                <p className="mb-3.5 text-sm font-medium text-foreground/90">Inclui neste plano</p>
                <ul className="grid gap-3 text-sm text-muted-foreground">
                    {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                            <CircleCheck size={16} className="mt-0.5 shrink-0 text-brand-teal/85" aria-hidden="true" />
                            <span className="text-foreground/85">{feature}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>

            <CardFooter className="mt-auto p-0 pt-7">
                <SpecularButton
                    size="md"
                    radius={16}
                    tint={plan.featured ? "#f2f2f7" : "#ffffff"}
                    tintOpacity={plan.featured ? 0.92 : 0.05}
                    blur={plan.featured ? 0 : 12}
                    textColor={plan.featured ? "#09090d" : "#f5f5f7"}
                    lineColor={plan.featured ? "#ffffff" : "#e2eaf8"}
                    baseColor={plan.featured ? "#cfd2dc" : "#6e7285"}
                    intensity={plan.featured ? 1.15 : 0.95}
                    idleIntensity={plan.featured ? 0.35 : 0.22}
                    followMouse={true}
                    autoAnimate={plan.featured}
                    className={cn("h-12 w-full justify-center text-sm", plan.featured ? "font-semibold" : "font-medium")}
                    onClick={() => window.open(salesContact(plan.name), "_blank", "noopener,noreferrer")}
                >
                    {plan.button}
                </SpecularButton>
            </CardFooter>
        </Card>
    );
}

export default function PricingCards() {
    return (
        <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
            {plans.map((plan, index) => (
                <Reveal
                    key={plan.name}
                    delay={index * 0.1}
                    className={cn("flex", plan.featured && "md:-translate-y-2")}
                >
                    {plan.featured ? (
                        <StarBorder
                            as="div"
                            className="flex! h-full w-full p-0! text-left! font-normal! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]"
                            backgroundColor="#0E0E15"
                            borderColor="rgba(255, 255, 255, 0.16)"
                            color="#e2eaf8"
                            trailColor="#9adfd8"
                            radius={24}
                            thickness={1.5}
                            duration={6.5}
                            stars={2}
                            glow={0.95}
                            sparkle={true}
                            hover="brighten"
                        >
                            <SpotlightCard
                                className="corner-glow flex h-full w-full rounded-3xl! bg-transparent! p-0! shadow-none! [&>span:nth-last-child(2)]:hidden"
                                style={{ "--spotlight-card-border": "transparent" } as CSSProperties}
                                spotlightColor="rgba(220, 238, 245, 0.28)"
                                spotlightSize={320}
                                intensity={0.22}
                                borderGlow={0.7}
                                flare={true}
                            >
                                <PlanCardContent plan={plan} />
                            </SpotlightCard>
                        </StarBorder>
                    ) : (
                        <SpotlightCard
                            className="corner-glow flex h-full w-full rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-0! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]!"
                            spotlightColor="rgba(210, 218, 232, 0.20)"
                            spotlightSize={320}
                            intensity={0.22}
                            borderGlow={0.75}
                            flare={true}
                        >
                            <PlanCardContent plan={plan} />
                        </SpotlightCard>
                    )}
                </Reveal>
            ))}
        </div>
    );
}
