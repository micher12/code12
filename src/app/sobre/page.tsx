import type { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import Contato from "@/components/Contato";
import Experiencia from "@/components/Experiencia";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projetos from "@/components/Projetos";
import Sobre from "@/components/Sobre";

export const metadata: Metadata = {
    title: "Sobre | Code12",
    description: "Conheça Michel Alves da Silva, bacharel em Ciência da Computação e desenvolvedor full stack. Veja sua experiência profissional e seus projetos.",
    alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
    return (
        <>
            <Header isAbout />
            <main id="conteudo" tabIndex={-1}>
                <Hero />
                <Sobre />
                <Experiencia />
                <Projetos />
                <Contato />
            </main>
            <Footer />
            <BackToTop />
        </>
    );
}
