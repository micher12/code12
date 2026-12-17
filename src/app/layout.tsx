import type { Metadata } from "next";
import { Instrument_Serif, Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "@/styles/global.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({ variable: "--font-display", subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-serif",
    subsets: ["latin"],
});
const title = "Code12 | Sites para negócios locais";
const description = "Criação e manutenção de sites para pequenos negócios. Compare os planos da Code12 e peça um orçamento pelo WhatsApp.";

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_DOMAIN || "https://code12.vercel.app"),
    title,
    description,
    alternates: { canonical: "/" },
    authors: [{ name: "Michel", url: "/sobre" }],
    robots: { index: true, follow: true },
    verification: { google: "DcS2F4DIyz9q4hteSY5vr2ekHekRbhcrDGHzqnydvRU" },
    openGraph: {
        title,
        description,
        type: "website",
        locale: "pt_BR",
        siteName: "Code12",
        images: ["/projeto5.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/projeto5.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="pt-BR" data-scroll-behavior="smooth">
            <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} ${instrumentSerif.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
