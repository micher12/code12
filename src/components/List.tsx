import type { LucideIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/shadcn/accordion";

interface ProjectDetail {
    icon: LucideIcon;
    title: string;
    content: string;
}

export default function List({ items }: { items: ProjectDetail[] }) {
    return (
        <Accordion type="single" collapsible className="border-t border-white/[0.08]" defaultValue={items[0]?.title}>
            {items.map(({ icon: Icon, title, content }) => (
                <AccordionItem value={title} key={title} className="border-white/[0.08]">
                    <AccordionTrigger className="min-h-11 py-2.5 text-foreground/90 hover:text-brand-teal hover:no-underline">
                        <span className="flex items-center gap-2.5">
                            <Icon size={17} className="shrink-0 text-brand-teal" aria-hidden="true" />
                            {title}
                        </span>
                    </AccordionTrigger>
                    <AccordionContent className="ps-7 leading-relaxed text-muted-foreground">{content}</AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
    );
}
