import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import List from "../List";
import { Reveal } from "@/components/SalesEffects";
import GlareHover from "@/components/react-bits/GlareHover";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Button } from "@/components/shadcn/button";
import { CardContent } from "@/components/shadcn/card";
import { cn } from "@/lib/utils";

interface Project {
    titulo: string;
    about: string;
    image: string;
    list: { icon: LucideIcon; title: string; content: string }[];
    link: string;
}

export default function SingleItem({ item, index }: { item: Project; index: number }) {
    const mediaFirst = index % 2 === 0;

    return (
        <Reveal>
            <article>
                <SpotlightCard
                    className="corner-glow rounded-3xl! border border-white/[0.08] bg-[#0B0B10]! p-5! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]! md:p-7!"
                    spotlightColor="rgba(226, 234, 248, 0.16)"
                    spotlightSize={360}
                    intensity={0.18}
                    borderGlow={0.75}
                    flare={true}
                >
                    <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10">
                        <div className={cn("group min-w-0", !mediaFirst && "lg:order-2")}>
                            <GlareHover
                                width="100%"
                                height="auto"
                                background="#08080C"
                                borderRadius="1rem"
                                borderColor="rgba(255, 255, 255, 0.08)"
                                glareColor="#ffffff"
                                glareOpacity={0.22}
                                glareSize={40}
                                variant="streak"
                                rimGlint={true}
                                className="w-full overflow-hidden"
                            >
                                <Image
                                    src={item.image}
                                    width={600}
                                    height={400}
                                    sizes="(min-width: 1024px) 520px, 100vw"
                                    className="aspect-[3/2] w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                    alt={`Imagem do projeto ${item.titulo}`}
                                />
                            </GlareHover>
                        </div>

                        <CardContent className={cn("min-w-0 p-0", !mediaFirst && "lg:order-1")}>
                            <div className="mb-3 flex items-center gap-3">
                                <span className="font-code text-xs text-brand-teal/90">0{index + 1}</span>
                                <span className="h-px w-10 bg-white/15" aria-hidden="true" />
                            </div>
                            <h3 className="text-3xl leading-tight text-foreground">{item.titulo}</h3>
                            <p className="mt-2.5 mb-5 text-sm leading-relaxed text-muted-foreground">{item.about}</p>
                            <List items={item.list} />
                            {item.link && (
                                <Button asChild className="btn-pearl mt-5 h-11 rounded-full border-0 px-6 hover:brightness-105">
                                    <Link href={item.link} target="_blank" rel="noreferrer" className="gap-2">
                                        Ver projeto
                                        <ArrowUpRight size={16} aria-hidden="true" />
                                    </Link>
                                </Button>
                            )}
                        </CardContent>
                    </div>
                </SpotlightCard>
            </article>
        </Reveal>
    );
}
