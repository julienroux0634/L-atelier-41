import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Réservation — L'Atelier 41 Châteaubriant" },
      { name: "description", content: "Réservez votre table à L'Atelier 41 : 41 Rue de la Libération, Châteaubriant. Horaires, téléphone, accès." },
      { property: "og:title", content: "Contact — L'Atelier 41" },
      { property: "og:description", content: "Réservation, horaires et accès à notre pizzeria de Châteaubriant." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
      <div className="text-center animate-fade-up">
        <span className="text-xs uppercase tracking-[0.25em] text-primary">Contact</span>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">Réservez votre table</h1>
        <p className="mt-4 text-muted-foreground">Nous serons ravis de vous accueillir à L'Atelier 41.</p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
          <h2 className="font-display text-2xl">Informations</h2>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 text-primary" /><span>41 Rue de la Libération<br />44110 Châteaubriant</span></li>
            <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-primary" /><a href="tel:+33240818575" className="hover:text-primary">02 40 81 85 75</a></li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-primary" /><a href="mailto:contact@latelier41.fr" className="hover:text-primary">contact@latelier41.fr</a></li>
            <li className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 text-primary" /><span>Lun : 12h–14h, 19h–22h<br />Mar : 12h–14h<br />Mer : Fermé<br />Jeu : 12h–14h, 19h–22h<br />Ven : 12h–14h, 19h–22h<br />Sam : 12h–14h, 19h–22h<br />Dim : 19h–22h</span></li>
          </ul>
          <a href="tel:+33240818575" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-warm)]">
            <Phone className="h-4 w-4" /> Appeler maintenant
          </a>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-soft)]">
          <iframe
            title="Plan d'accès L'Atelier 41"
            src="https://www.google.com/maps?q=Ch%C3%A2teaubriant&output=embed"
            className="h-full min-h-[400px] w-full"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}