"use client";

import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/shadcn/button";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        function sync() {
            setVisible(window.scrollY > 300);
        }

        sync();
        window.addEventListener("scroll", sync, { passive: true });
        return () => window.removeEventListener("scroll", sync);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.9 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="fixed right-5 bottom-5 z-40"
                >
                    <Button
                        variant="outline"
                        size="icon"
                        className="size-11 rounded-full border-white/[0.12] bg-[#0B0B10]/90 text-foreground shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors hover:border-white/25 hover:bg-[#161620]"
                        aria-label="Voltar ao topo"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        <ChevronUp aria-hidden="true" />
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
