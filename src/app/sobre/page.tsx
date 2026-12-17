import type { Metadata } from "next";
import BackToTop from "@/components/BackToTop";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projetos from "@/components/Projetos";
import Sobre from "@/components/Sobre";

export const metadata: Metadata = {
    title: "Sobre | Code12",
    description: "Conheça Michel Alves da Silva, desenvolvedor fullstack da Code12, e veja seus projetos.",
    alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
    return (
        <>
            <Header isAbout />
            <main id="conteudo" tabIndex={-1}>
                <Hero />
                <Sobre />
                <Projetos />
                <Contato />
            </main>
            <Footer />
            <BackToTop />
        </>
    );
}
