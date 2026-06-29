import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Phone, Heart, Award, Users } from "lucide-react";
import interior from "@/assets/restaurant-interior.jpg";
import oven from "@/assets/wood-fire-oven.jpg";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — L'Atelier 41, pizzeria à Châteaubriant" },
      { name: "description", content: "Découvrez l'histoire de L'Atelier 41, pizzeria artisanale au feu de bois située à Châteaubriant. Une équipe passionnée, des produits frais." },
      { property: "og:title", content: "À propos — L'Atelier 41" },
      { property: "og:description", content: "Notre histoire, notre équipe, notre passion pour la cuisine italienne." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8 animate-fade-up">
          <span className="text-xs uppercase tracking-[0.25em] text-primary">Notre histoire</span>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl">Une table, une passion.</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            L'Atelier 41, c'est l'histoire d'une équipe — Jane, Sébastien, Kévin et toute la famille de la maison — qui a souhaité ouvrir une pizzeria authentique au cœur de Châteaubriant. Un lieu où l'on cuisine pour faire plaisir, sans compromis sur la qualité.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={oven} alt="Four à feu de bois" loading="lazy" width={1600} height={1072} className="rounded-2xl shadow-[var(--shadow-soft)]" />
          <div>
            <h2 className="font-display text-4xl">Le feu de bois, notre signature</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Nos pizzas sont cuites dans un véritable four à bois, qui donne à la pâte cette texture incomparable : croustillante à l'extérieur, moelleuse à l'intérieur. Une cuisson artisanale qui demande de l'attention — et qui en vaut chaque minute.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nous travaillons avec des producteurs locaux pour garantir la fraîcheur et la qualité de chaque ingrédient. Tout est préparé maison : la pâte, les sauces, et même nos desserts.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Heart, n: "10+", t: "Années de passion" },
              { icon: Users, n: "200+", t: "Avis Google positifs" },
              { icon: Award, n: "4,5/5", t: "Note moyenne" },
            ].map((s) => (
              <div key={s.t} className="rounded-2xl border border-border bg-card p-8 text-center shadow-[var(--shadow-soft)]">
                <s.icon className="mx-auto h-8 w-8 text-primary" />
                <p className="mt-4 font-display text-5xl">{s.n}</p>
                <p className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="font-display text-4xl">Une ambiance chaleureuse</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Notre salle a été pensée pour vous offrir un moment agréable : mobilier épuré, éclairages doux, et une terrasse-jardin à l'arrière pour les beaux jours. Que ce soit pour un déjeuner rapide, un dîner en amoureux ou un anniversaire entre amis, vous êtes chez vous.
            </p>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
              <Phone className="h-4 w-4" /> Réserver une table
            </Link>
          </div>
          <img src={interior} alt="Salle du restaurant" loading="lazy" width={1600} height={1072} className="order-1 rounded-2xl shadow-[var(--shadow-soft)] lg:order-2" />
        </div>
      </section>
    </>
  );
}