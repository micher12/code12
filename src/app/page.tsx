import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PricingCards from "@/components/PricingCards";
import { BlurHeading, CornerLightRays, PlansHeading, Reveal, SpecularAction } from "@/components/SalesEffects";
import GlareHover from "@/components/react-bits/GlareHover";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/shadcn/button";
import { Card, CardDescription, CardHeader, CardFooter } from "@/components/shadcn/card";
import { getPricing } from "@/lib/pricing";
import { salesContact } from "@/lib/sales-contact";

const steps = [
    ["Conversa", "Você conta o que precisa e escolhemos o plano."],
    ["Prévia", "Você aprova o site antes de colocarmos no ar."],
    ["Publicação e suporte", "Publicamos o site e cuidamos dos ajustes técnicos do plano."],
];

export default function Home() {
    const pricing = getPricing();

    return (
        <>
            <Header />
            <main id="conteudo" tabIndex={-1}>
                <section
                    className="relative isolate grid min-h-[32rem] place-items-center overflow-hidden py-20 text-center md:min-h-[38rem] md:py-24"
                    aria-labelledby="sales-title"
                >
                    <CornerLightRays raysOrigin="top-right" opacity={0.44} />
                    <div
                        aria-hidden="true"
                        className="bg-obsidian-grid pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-64 mask-[linear-gradient(to_top,black_0%,transparent_80%)]"
                    />
                    <div className="site-container grid justify-items-center gap-6">
                        <div className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#0B0B10]/85 px-4 py-1.5 backdrop-blur-md">
                            <ShinyText
                                text="Sites sob medida para negócios locais"
                                color="#9A9AA6"
                                shineColor="#FFFFFF"
                                speed={3}
                                className="text-xs font-medium tracking-wide"
                            />
                        </div>
                        <BlurHeading
                            as="h1"
                            id="sales-title"
                            text="Um site à altura"
                            accentText="do seu negócio."
                            trigger="load"
                            centered
                            className="text-[clamp(2.65rem,7.6vw,5.75rem)] leading-[0.98]"
                        />
                        <p className="max-w-[34rem] text-base leading-relaxed text-muted-foreground md:text-lg">
                            Mostre seus serviços com clareza, facilite o contato e receba pedidos de orçamento direto no WhatsApp.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                            <Magnet padding={48} magnetStrength={4} scale={1.02}>
                                <Button asChild size="lg" className="btn-pearl h-12 rounded-full border-0 px-7 hover:brightness-105">
                                    <a href="#planos">Ver planos</a>
                                </Button>
                            </Magnet>
                            <SpecularAction href={salesContact()} external>
                                Falar no WhatsApp
                            </SpecularAction>
                        </div>
                    </div>
                </section>

                <section id="planos" className="scroll-mt-24 overflow-x-clip pt-10 pb-16 md:pt-14 md:pb-24" aria-labelledby="plans-title">
                    <div className="site-container">
                        <div className="mx-auto max-w-2xl text-center">
                            <PlansHeading />
                            <p className="mt-4 text-base text-muted-foreground md:text-lg">
                                Compare valores, implantação e o que acompanha cada pacote.
                            </p>
                        </div>
                        <PricingCards pricing={pricing} />
                        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
                            O domínio é registrado em seu nome e pago à parte. Textos, fotos, loja virtual, agendamento, anúncios e alterações maiores têm orçamento separado.
                        </p>
                    </div>
                </section>

                <section className="corner-glow-tl border-y border-white/[0.06] bg-[#08080C] py-14 md:py-22" aria-labelledby="proof-title">
                    <Reveal className="site-container grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
                        <div>
                            <BlurHeading
                                as="h2"
                                id="proof-title"
                                text="Veja o que a Code12"
                                accentText="já criou."
                                trigger="view"
                                className="max-w-[16ch] text-4xl leading-tight md:text-5xl"
                            />
                            <p className="mt-4 mb-6 max-w-[42ch] leading-relaxed text-muted-foreground">
                                Conheça uma landing page adaptada para celular e explore os outros projetos da Code12, de sistemas web a aplicações de dados.
                            </p>
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-full border-white/[0.12] bg-white/[0.04] px-6 text-foreground hover:border-white/25 hover:bg-white/[0.1]"
                            >
                                <Link href="/sobre#projetos" className="gap-2">
                                    Ver portfólio
                                    <ArrowUpRight size={16} aria-hidden="true" />
                                </Link>
                            </Button>
                        </div>
                        <GlareHover
                            width="100%"
                            height="auto"
                            background="#0B0B10"
                            borderRadius="1.5rem"
                            borderColor="rgba(255, 255, 255, 0.08)"
                            glareColor="#ffffff"
                            glareOpacity={0.22}
                            glareSize={42}
                            variant="streak"
                            rimGlint={true}
                            className="w-full overflow-hidden shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]"
                        >
                            <figure className="w-full">
                                <figcaption className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-5 py-3.5 text-sm">
                                    <span className="font-medium text-foreground">Landing Page</span>
                                    <span className="font-code text-xs text-muted-foreground">Projeto Code12</span>
                                </figcaption>
                                <div className="p-2.5">
                                    <Image
                                        src="/projeto5.png"
                                        alt="Landing page da Code12 exibida em um notebook e em um celular"
                                        width={650}
                                        height={295}
                                        sizes="(min-width: 1024px) 650px, 100vw"
                                        className="aspect-[650/295] w-full rounded-2xl object-cover"
                                    />
                                </div>
                            </figure>
                        </GlareHover>
                    </Reveal>
                </section>

                <section className="site-container py-14 md:py-22" aria-labelledby="process-title">
                    <BlurHeading
                        as="h2"
                        id="process-title"
                        text="Do orçamento à"
                        accentText="publicação."
                        trigger="view"
                        inlineAccent
                        className="text-4xl leading-tight md:text-5xl"
                    />
                    <ol className="mt-8 grid gap-4 md:grid-cols-3">
                        {steps.map(([title, text], index) => (
                            <li key={title} className="flex">
                                <Reveal delay={index * 0.1} className="flex w-full">
                                    <SpotlightCard
                                        className="corner-glow flex w-full rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-0! shadow-none!"
                                        spotlightColor="rgba(226, 234, 248, 0.18)"
                                        spotlightSize={260}
                                        intensity={0.2}
                                        borderGlow={0.75}
                                        flare={true}
                                    >
                                        <Card className="w-full gap-2 border-0 bg-transparent p-6 shadow-none">
                                            <CardHeader className="gap-2 p-0">
                                                <span aria-hidden="true" className="font-code text-xs text-brand-teal/90">
                                                    0{index + 1}
                                                </span>
                                                <h3 className="text-xl text-foreground">{title}</h3>
                                                <CardDescription className="leading-relaxed text-muted-foreground">{text}</CardDescription>
                                            </CardHeader>
                                        </Card>
                                    </SpotlightCard>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </section>

                <section id="orcamento" className="site-container scroll-mt-24 pb-16 md:pb-24" aria-labelledby="quote-title">
                    <Reveal>
                        <SpotlightCard
                            className="corner-glow rounded-3xl! border border-white/[0.1] bg-[#0B0B10]! p-0! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]!"
                            spotlightColor="rgba(226, 234, 248, 0.24)"
                            spotlightSize={380}
                            intensity={0.22}
                            borderGlow={0.85}
                            flare={true}
                        >
                            <Card className="flex-col items-stretch gap-6 border-0 bg-transparent p-7 shadow-none md:flex-row md:items-center md:justify-between md:p-10">
                                <CardHeader className="gap-2 p-0">
                                    <h2 id="quote-title" className="text-3xl leading-tight md:text-5xl">
                                        Seu site começa com{" "}
                                        <span className="font-serif font-normal italic text-[#EAEAF2]">uma conversa.</span>
                                    </h2>
                                    <CardDescription className="text-base text-muted-foreground">
                                        Conte o que sua empresa faz e o que você quer colocar no ar.
                                    </CardDescription>
                                </CardHeader>
                                <CardFooter className="shrink-0 p-0">
                                    <Magnet padding={40} magnetStrength={4} scale={1.02}>
                                        <Button asChild size="lg" className="btn-pearl h-12 w-full rounded-full border-0 px-7 hover:brightness-105 md:w-auto">
                                            <a href={salesContact()}>Pedir orçamento</a>
                                        </Button>
                                    </Magnet>
                                </CardFooter>
                            </Card>
                        </SpotlightCard>
                    </Reveal>
                </section>
            </main>
            <Footer />
        </>
    );
}
