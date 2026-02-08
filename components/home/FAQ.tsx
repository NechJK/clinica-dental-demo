import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
    {
        question: "¿Duelen los tratamientos?",
        answer: "Nuestra prioridad es tu comodidad. Utilizamos anestesia de última generación y técnicas mínimamente invasivas para garantizar tratamientos sin dolor."
    },
    {
        question: "¿Cuánto tiempo dura una limpieza dental?",
        answer: "Una limpieza estándar toma aproximadamente 30 a 45 minutos. Si hay problemas periodontales, podría requerir más tiempo o sesiones adicionales."
    },
    {
        question: "¿Aceptan seguros médicos?",
        answer: "Sí, trabajamos con los principales seguros como Salud SA, Ecuasanitas y BMI. Nuestro equipo te ayudará con los trámites de reembolso si es necesario."
    },
    {
        question: "¿Tienen planes de financiamiento?",
        answer: "Ofrecemos planes de pago flexibles y sin intereses para tratamientos mayores como ortodoncia e implantes. Aceptamos todas las tarjetas de crédito."
    },
    {
        question: "¿Qué hago si tengo una emergencia?",
        answer: "Contamos con atención de emergencia. Llámanos inmediatamente a nuestro número directo y te daremos prioridad en la agenda."
    }
];

export function FAQ() {
    return (
        <section id="faq" className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900">Preguntas Frecuentes</h2>
                    <p className="text-lg text-muted-foreground">
                        Resolvemos tus dudas antes de tu visita.
                    </p>
                </div>

                <Accordion type="single" collapsible className="w-full bg-white rounded-xl shadow-sm border px-6">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-left text-lg font-medium text-slate-900">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 text-base leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
