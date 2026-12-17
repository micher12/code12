"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore, type ReactNode } from "react";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import BlurText from "@/components/react-bits/BlurText";
import type { RaysOrigin } from "@/components/react-bits/LightRays";
import SpecularButton from "@/components/react-bits/SpecularButton";
import { cn } from "@/lib/utils";

const LightRays = dynamic(() => import("@/components/react-bits/LightRays"), { ssr: false });

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

export function useReducedMotion() {
    return useSyncExternalStore(
        subscribeToMotion,
        () => window.matchMedia(motionQuery).matches,
        () => true,
    );
}

export function CornerLightRays({
    raysOrigin = "top-right",
    raysColor = "#DCE6F5",
    opacity = 0.42,
    className,
}: {
    raysOrigin?: RaysOrigin;
    raysColor?: string;
    opacity?: number;
    className?: string;
}) {
    const reduceMotion = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-0 -z-10 overflow-hidden mask-[linear-gradient(black_70%,transparent)]",
                className,
            )}
        >
            <div className="corner-glow absolute inset-0" />
            {!reduceMotion && (
                <LightRays
                    raysOrigin={raysOrigin}
                    raysColor={raysColor}
                    raysSpeed={0.55}
                    lightSpread={1.15}
                    rayLength={1.85}
                    glow={0.35}
                    haze={0.28}
                    atmosphere={0.45}
                    intensity={0.85}
                    fadeDistance={1.0}
                    saturation={0.25}
                    followMouse={true}
                    mouseInfluence={0.08}
                    noiseAmount={0.04}
                    opacity={opacity}
                    maxDevicePixelRatio={1.5}
                    className="h-full w-full"
                />
            )}
        </div>
    );
}

export function BlurHeading({
    as: Tag = "h2",
    id,
    text,
    accentText,
    trigger = "view",
    centered = false,
    className,
    accentClassName,
    inlineAccent = false,
}: {
    as?: "h1" | "h2";
    id?: string;
    text: string;
    accentText?: string;
    trigger?: "load" | "view";
    centered?: boolean;
    className?: string;
    accentClassName?: string;
    inlineAccent?: boolean;
}) {
    const reduceMotion = useReducedMotion();

    return (
        <div className={cn("font-heading font-bold tracking-[-0.036em]", className)}>
            <Tag id={id} className={reduceMotion ? undefined : "sr-only"}>
                {text}
                {accentText && (
                    <>
                        {" "}
                        <span className={cn("font-serif font-normal italic", accentClassName)}>{accentText}</span>
                    </>
                )}
            </Tag>
            {!reduceMotion && (
                <div
                    aria-hidden="true"
                    className={cn(
                        inlineAccent ? "flex flex-wrap items-baseline gap-x-[0.26em]" : "grid gap-y-1",
                        centered && (inlineAccent ? "justify-center" : "justify-items-center"),
                    )}
                >
                    <BlurText
                        text={text}
                        trigger={trigger}
                        effect="blur"
                        blur={10}
                        distance={20}
                        direction="bottom"
                        delay={55}
                        stepDuration={0.34}
                        className={cn(centered && !inlineAccent && "justify-center")}
                    />
                    {accentText && (
                        <BlurText
                            text={accentText}
                            trigger={trigger}
                            effect="blur"
                            blur={10}
                            distance={20}
                            direction="bottom"
                            delay={75}
                            stepDuration={0.36}
                            className={cn(
                                "font-serif font-normal italic tracking-[-0.02em] text-[#EAEAF2]",
                                centered && !inlineAccent && "justify-center",
                                accentClassName,
                            )}
                        />
                    )}
                </div>
            )}
        </div>
    );
}

export function PlansHeading() {
    return (
        <BlurHeading
            as="h2"
            id="plans-title"
            text="Planos simples e diretos,"
            accentText="sem taxas ocultas."
            trigger="view"
            centered
            inlineAccent
            className="text-center text-[clamp(2.15rem,4.3vw,3.6rem)] leading-[1.08]"
        />
    );
}

export function Reveal({
    children,
    delay = 0,
    distance = 26,
    duration = 0.65,
    threshold = 0.12,
    className,
}: {
    children: ReactNode;
    delay?: number;
    distance?: number;
    duration?: number;
    threshold?: number;
    className?: string;
}) {
    return (
        <AnimatedContent
            distance={distance}
            direction="vertical"
            duration={duration}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity={true}
            threshold={threshold}
            delay={delay}
            once={true}
            className={className}
        >
            {children}
        </AnimatedContent>
    );
}

export function SparkleDivider({ className }: { className?: string }) {
    return (
        <div aria-hidden="true" className={cn("my-4 flex items-center gap-3", className)}>
            <span className="h-px flex-1 bg-linear-to-r from-transparent via-white/15 to-white/25" />
            <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0 text-white/65"
            >
                <path
                    d="M8 0.5L9.75 6.25L15.5 8L9.75 9.75L8 15.5L6.25 9.75L0.5 8L6.25 6.25L8 0.5Z"
                    fill="currentColor"
                />
            </svg>
            <span className="h-px flex-1 bg-linear-to-l from-transparent via-white/15 to-white/25" />
        </div>
    );
}

export function SpecularAction({
    href,
    external = false,
    children,
    className,
}: {
    href: string;
    external?: boolean;
    children: ReactNode;
    className?: string;
}) {
    function handleClick() {
        if (href.startsWith("#")) {
            document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
            return;
        }
        if (external) {
            window.open(href, "_blank", "noopener,noreferrer");
            return;
        }
        window.location.assign(href);
    }

    return (
        <SpecularButton
            size="md"
            radius={999}
            tint="#ffffff"
            tintOpacity={0.05}
            blur={12}
            textColor="#f5f5f7"
            lineColor="#e2eaf8"
            baseColor="#6e7285"
            intensity={0.95}
            idleIntensity={0.22}
            followMouse={true}
            className={cn("h-12 px-7 text-sm font-medium", className)}
            onClick={handleClick}
        >
            {children}
        </SpecularButton>
    );
}
