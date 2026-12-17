"use client";

import { CircleAlert, CircleCheck, Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa6";
import { useState, type FormEvent } from "react";
import { BlurHeading, Reveal } from "@/components/SalesEffects";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { Alert, AlertDescription } from "@/components/shadcn/alert";
import { Button } from "@/components/shadcn/button";
import { Card, CardContent, CardHeader } from "@/components/shadcn/card";
import { Input } from "@/components/shadcn/input";
import { Label } from "@/components/shadcn/label";
import { Spinner } from "@/components/shadcn/spinner";
import { Textarea } from "@/components/shadcn/textarea";
import getToken from "@/lib/getToken";
import { salesContact } from "@/lib/sales-contact";

const socials = [
    { icon: FaGithub, href: "https://www.github.com/micher12", label: "GitHub" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/michel-alves-dev/", label: "LinkedIn" },
    { icon: Mail, href: `mailto:${process.env.NEXT_PUBLIC_EMAIL || "contatocode12@gmail.com"}`, label: "E-mail" },
    { icon: MessageCircle, href: salesContact(), label: "WhatsApp" },
    { icon: FaInstagram, href: "https://www.instagram.com/code12_oficial/", label: "Instagram" },
];

const unavailable = "Não foi possível enviar a mensagem. Tente novamente ou fale pelo WhatsApp.";

export default function Contato() {
    const [sending, setSending] = useState(false);
    const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

    async function sendMail(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (sending) return;

        const fields = new FormData(event.currentTarget);
        const nome = String(fields.get("nome") ?? "").trim();
        const email = String(fields.get("email") ?? "").trim();
        const telefone = String(fields.get("telefone") ?? "").trim();
        const message = String(fields.get("message") ?? "").trim();
        const digits = telefone.replace(/\D/g, "");
        const hasCountryCode = digits.length > 11 && digits.startsWith("55");
        const localPhone = hasCountryCode ? digits.slice(2) : digits;

        if (!nome || !email || !message || !/^\d{10,11}$/.test(localPhone)) {
            setFeedback({ type: "error", text: "Confira os campos e informe um número de WhatsApp com DDD." });
            return;
        }

        setFeedback(null);
        setSending(true);

        try {
            const response = await fetch("/api/sendmail", {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${await getToken()}` },
                body: JSON.stringify({ nome, email, message, telefone }),
            });
            const result = await response.json();

            if (!response.ok || !result.sucesso) {
                setFeedback({ type: "error", text: typeof result.erro === "string" ? result.erro : unavailable });
                return;
            }

            setFeedback({ type: "success", text: "Contato enviado com sucesso!" });
        } catch {
            setFeedback({ type: "error", text: unavailable });
        } finally {
            setSending(false);
        }
    }

    return (
        <section id="contato" className="corner-glow-tl scroll-mt-24 border-t border-white/[0.06] bg-[#08080C] py-14 md:py-22" aria-labelledby="contact-title">
            <Reveal className="site-container grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div>
                    <BlurHeading
                        as="h2"
                        id="contact-title"
                        text="Vamos construir"
                        accentText="juntos."
                        trigger="view"
                        inlineAccent
                        className="text-4xl leading-tight md:text-5xl"
                    />
                    <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
                        Tem um projeto em mente? Me conte a ideia e respondo o quanto antes.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                        {socials.map(({ icon: Icon, href, label }) => (
                            <Button
                                key={label}
                                asChild
                                variant="outline"
                                size="icon"
                                className="size-11 rounded-full border-white/[0.1] bg-white/[0.04] text-foreground/85 hover:border-white/25 hover:bg-white/[0.1] hover:text-foreground"
                            >
                                <a href={href} target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer" aria-label={label}>
                                    <Icon aria-hidden="true" />
                                </a>
                            </Button>
                        ))}
                    </div>
                </div>

                <SpotlightCard
                    className="corner-glow rounded-3xl! border border-white/[0.09] bg-[#0B0B10]! p-0! shadow-[0_24px_60px_-28px_rgba(0,0,0,0.95)]!"
                    spotlightColor="rgba(226, 234, 248, 0.18)"
                    spotlightSize={360}
                    intensity={0.18}
                    borderGlow={0.8}
                    flare={true}
                >
                    <Card className="border-0 bg-transparent p-6 shadow-none sm:p-8">
                        <CardHeader className="p-0 pb-5">
                            <h3 className="text-2xl text-foreground">Envie uma mensagem</h3>
                        </CardHeader>
                        <CardContent className="p-0">
                            <form onSubmit={sendMail} aria-busy={sending} className="grid gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="nome">Nome</Label>
                                    <Input
                                        id="nome"
                                        name="nome"
                                        autoComplete="name"
                                        placeholder="Seu nome"
                                        required
                                        className="h-11 rounded-xl border-white/[0.1] bg-white/[0.03]"
                                    />
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">E-mail</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="voce@email.com"
                                            required
                                            className="h-11 rounded-xl border-white/[0.1] bg-white/[0.03]"
                                        />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="telefone">WhatsApp</Label>
                                        <Input
                                            id="telefone"
                                            name="telefone"
                                            type="tel"
                                            autoComplete="tel-national"
                                            placeholder="(13) 92222-2222"
                                            required
                                            className="h-11 rounded-xl border-white/[0.1] bg-white/[0.03]"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="message">Mensagem</Label>
                                    <Textarea
                                        id="message"
                                        name="message"
                                        placeholder="Conte sobre seu projeto..."
                                        required
                                        className="min-h-28 rounded-xl border-white/[0.1] bg-white/[0.03]"
                                    />
                                </div>
                                {feedback && (
                                    <Alert variant={feedback.type === "error" ? "destructive" : "default"} className="rounded-xl border-white/[0.1] bg-white/[0.03]">
                                        {feedback.type === "error" ? <CircleAlert aria-hidden="true" /> : <CircleCheck aria-hidden="true" />}
                                        <AlertDescription>{feedback.text}</AlertDescription>
                                    </Alert>
                                )}
                                <Button
                                    type="submit"
                                    disabled={sending}
                                    className="btn-pearl mt-1 h-12 w-full rounded-full border-0 hover:brightness-105"
                                >
                                    {sending && <Spinner aria-hidden="true" className="motion-reduce:animate-none" />}
                                    {sending ? "Enviando…" : "Enviar mensagem"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </SpotlightCard>
            </Reveal>
        </section>
    );
}
