import { createFileRoute } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import quatreFromages from "@/assets/pizza-quatre-fromages.jpg";
import salade from "@/assets/salade-burrata.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import heroPizza from "@/assets/hero-pizza.jpg";

export const Route = createFileRoute("/carte")({
  head: () => ({
    meta: [
      { title: "Notre Carte — L'Atelier 41 Châteaubriant" },
      { name: "description", content: "Découvrez notre carte : pizzas au feu de bois, entrées, pâtes maison, desserts. Produits frais et locaux." },
      { property: "og:title", content: "La Carte — L'Atelier 41" },
      { property: "og:description", content: "Pizzas signature, pâtes, salades, desserts maison." },
    ],
  }),
  component: Menu,
});

const pizzas = [
  { name: "Margherita", desc: "Tomate, mozzarella, basilic frais, huile d'olive", price: "11" },
  { name: "Reine", desc: "Tomate, mozzarella, jambon, champignons", price: "13" },
  { name: "Douceur ⭐", desc: "Crème, 4 fromages, miel — notre best-seller", price: "15" },
  { name: "Pêcheur", desc: "Crème, saumon fumé, mozzarella, aneth", price: "16" },
  { name: "Tartiflette", desc: "Crème, pommes de terre, reblochon, lardons, oignons", price: "15" },
  { name: "Végétarienne", desc: "Tomate, mozzarella, légumes grillés de saison", price: "13" },
  { name: "Capricciosa", desc: "Tomate, mozzarella, jambon, champignons, artichauts, olives", price: "14" },
  { name: "Chèvre Miel", desc: "Crème, mozzarella, chèvre, miel, noix", price: "14" },
];
const starters = [
  { name: "Burrata & Prosciutto", desc: "Burrata crémeuse, jambon cru, roquette, balsamique", price: "12" },
  { name: "Salade Atelier", desc: "Mesclun, tomates, mozzarella, jambon de pays", price: "10" },
  { name: "Antipasti", desc: "Assortiment de charcuteries et fromages italiens", price: "14" },
];
const pastas = [
  { name: "Carbonara", desc: "Recette traditionnelle, œuf, pecorino, lardons", price: "13" },
  { name: "Bolognaise", desc: "Sauce maison mijotée, parmesan", price: "12" },
  { name: "Pesto Maison", desc: "Pesto frais, pignons, parmesan", price: "12" },
];
const desserts = [
  { name: "Tiramisu Maison ⭐", desc: "Recette traditionnelle au mascarpone et cacao", price: "7" },
  { name: "Café gourmand", desc: "Café et trio de mini-douceurs", price: "8" },
  { name: "Boule de glace", desc: "Au choix selon les parfums du jour", price: "3" },
];

function Section({ title, items }: { title: string; items: { name: string; desc: string; price: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-3xl text-primary">{title}</h2>
      <div className="mt-6 divide-y divide-border">
        {items.map((i) => (
          <div key={i.name} className="flex items-baseline justify-between gap-4 py-4">
            <div>
              <p className="font-display text-lg">{i.name}</p>
              <p className="text-sm text-muted-foreground">{i.desc}</p>
            </div>
            <p className="shrink-0 font-display text-lg text-primary">{i.price} €</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Menu() {
  return (
    <>
      <section className="relative isolate overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <img src={heroPizza} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="mx-auto max-w-4xl px-6 text-center text-white animate-fade-up">
          <span className="text-xs uppercase tracking-[0.25em] text-accent">Notre carte</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Une cuisine généreuse, faite maison.</h1>
          <p className="mt-5 text-white/85">
            Pizzas au feu de bois, pâtes fraîches, entrées et desserts maison — préparés chaque jour avec des produits de saison.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <img src={quatreFromages} alt="Pizza quatre fromages" loading="lazy" width={1200} height={1200} className="rounded-2xl object-cover shadow-[var(--shadow-soft)]" />
          <img src={salade} alt="Salade burrata" loading="lazy" width={1200} height={1200} className="rounded-2xl object-cover shadow-[var(--shadow-soft)]" />
          <img src={tiramisu} alt="Tiramisu" loading="lazy" width={1200} height={1200} className="rounded-2xl object-cover shadow-[var(--shadow-soft)]" />
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Section title="Pizzas au feu de bois" items={pizzas} />
          <div className="space-y-12">
            <Section title="Entrées & Salades" items={starters} />
            <Section title="Pâtes maison" items={pastas} />
            <Section title="Desserts" items={desserts} />
          </div>
        </div>

        <p className="mt-12 text-center text-sm text-muted-foreground">
          Carte indicative — susceptible d'évoluer selon les saisons et les produits disponibles.
        </p>

        <div className="mt-10 text-center">
          <a href="tel:+33240818575" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-[var(--shadow-warm)] hover:scale-[1.03] transition-transform">
            <Phone className="h-5 w-5" /> Commander à emporter
          </a>
        </div>
      </section>
    </>
  );
}