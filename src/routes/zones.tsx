import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/zones")({
  head: () => ({
    meta: [
      { title: "Zones de livraison et villes servies — L'Atelier 41" },
      { name: "description", content: "L'Atelier 41 sert Châteaubriant et ses environs : Soudan, Erbray, Louisfert, Rougé, Issé, Moisdon-la-Rivière. Pizzas à emporter." },
      { property: "og:title", content: "Zones servies — L'Atelier 41" },
      { property: "og:description", content: "Pizzeria au feu de bois à Châteaubriant — découvrez nos villes voisines." },
    ],
  }),
  component: Zones,
});

const zones = [
  { city: "Châteaubriant", desc: "Notre maison : 41 Rue Aristide Briand, en plein centre.", time: "Sur place & à emporter" },
  { city: "Soudan", desc: "À 5 minutes de l'Atelier, à emporter en quelques minutes.", time: "À emporter" },
  { city: "Erbray", desc: "Une halte gourmande sur la route de la Mée.", time: "À emporter" },
  { city: "Louisfert", desc: "Vos pizzas chaudes du four à votre table familiale.", time: "À emporter" },
  { city: "Rougé", desc: "Un détour qui vaut le coup — produits frais garantis.", time: "À emporter" },
  { city: "Issé", desc: "À deux pas de Châteaubriant, vos commandes prêtes rapidement.", time: "À emporter" },
  { city: "Moisdon-la-Rivière", desc: "Profitez de nos pizzas signature lors de votre passage.", time: "À emporter" },
  { city: "Béré", desc: "Un quartier voisin idéal pour une soirée pizza improvisée.", time: "À emporter" },
];

function Zones() {
  return (
    <>
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8 animate-fade-up">
          <span className="text-xs uppercase tracking-[0.25em] text-primary">Nous servons</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Châteaubriant & alentours</h1>
          <p className="mt-5 text-muted-foreground">
            Que vous soyez de Châteaubriant ou des communes voisines, l'Atelier 41 vous accueille — sur place ou à emporter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {zones.map((z) => (
            <div key={z.city} className="rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-warm)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl">{z.city}</h2>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{z.desc}</p>
              <p className="mt-4 text-xs uppercase tracking-wider text-primary">{z.time}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-primary p-10 text-center text-primary-foreground shadow-[var(--shadow-warm)]">
          <h2 className="font-display text-3xl">Votre ville n'est pas listée ?</h2>
          <p className="mt-3 text-primary-foreground/85">Appelez-nous, nous trouverons une solution pour votre commande.</p>
          <a href="tel:+33240818575" className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground">
            <Phone className="h-5 w-5" /> Appeler maintenant
          </a>
        </div>
      </section>
    </>
  );
}