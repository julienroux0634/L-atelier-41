import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Phone, Flame, Leaf, MapPin, Star, ChevronRight, UtensilsCrossed, Quote } from "lucide-react";
import heroPizza from "@/assets/hero-pizza.jpg";
import interior from "@/assets/restaurant-interior.jpg";
import oven from "@/assets/wood-fire-oven.jpg";
import salade from "@/assets/salade-burrata.jpg";
import tiramisu from "@/assets/tiramisu.jpg";
import quatreFromages from "@/assets/pizza-quatre-fromages.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "L'Atelier 41 — Pizzeria au feu de bois à Châteaubriant" },
      { name: "description", content: "Pizzeria artisanale à Châteaubriant. Pizzas au feu de bois, pâtes maison, produits frais. Sur place, à emporter, terrasse en été." },
      { property: "og:title", content: "L'Atelier 41 — Pizzeria au feu de bois" },
      { property: "og:description", content: "Pizzas au feu de bois, produits frais et locaux à Châteaubriant." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={heroPizza}
            alt="Pizza au feu de bois L'Atelier 41"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8 lg:py-40">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white backdrop-blur">
              <Flame className="h-3.5 w-3.5 text-accent" /> Feu de bois · Châteaubriant
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              La pizza authentique,<br />
              <span className="text-accent italic">cuite au feu de bois.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Bienvenue à L'Atelier 41 — produits frais, pâte maison, ambiance chaleureuse. Une table de quartier qui prend le temps de bien faire.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="tel:+33240818575"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground shadow-[var(--shadow-warm)] transition-transform hover:scale-[1.04]"
              >
                <Phone className="h-5 w-5" /> Appeler maintenant
              </a>
              <Link
                to="/carte"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Voir la carte <ChevronRight className="h-5 w-5" />
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-6 text-white/85">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm">+200 avis Google · Note 4,5 / 5</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { icon: Flame, title: "Four à feu de bois", desc: "Une cuisson artisanale qui donne à nos pizzas ce goût authentique et cette croûte croustillante." },
            { icon: Leaf, title: "Produits frais & locaux", desc: "Nous travaillons avec nos producteurs de la région pour une cuisine sincère et de saison." },
            { icon: UtensilsCrossed, title: "Fait maison", desc: "Pâte, sauces et desserts préparés chaque jour par notre équipe avec passion." },
          ].map((f, i) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-warm)]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform group-hover:scale-110">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl">{f.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="bg-secondary/50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col items-center text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-primary">Nos incontournables</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Les classiques de la maison</h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Un aperçu de ce que nos clients commandent et recommandent le plus.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {[
              { img: quatreFromages, name: "Pizza Douceur", tag: "Best-seller", desc: "Crème, 4 fromages, miel — le succès incontournable de l'Atelier." },
              { img: salade, name: "Burrata & Prosciutto", tag: "Fraîcheur", desc: "Burrata crémeuse, jambon cru, roquette et glaçage balsamique." },
              { img: tiramisu, name: "Tiramisu Maison", tag: "Dessert", desc: "Recette traditionnelle, mascarpone onctueux, cacao amer." },
            ].map((d) => (
              <article key={d.name} className="group overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-soft)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-warm)]">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={d.img} alt={d.name} loading="lazy" width={1200} height={900} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-primary">{d.tag}</span>
                  <h3 className="mt-2 font-display text-2xl">{d.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/carte" className="inline-flex items-center gap-2 font-semibold text-primary hover:gap-3 transition-all">
              Découvrir toute la carte <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERIOR + STORY */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src={interior} alt="Salle du restaurant L'Atelier 41" loading="lazy" width={1600} height={1072} className="rounded-2xl shadow-[var(--shadow-soft)]" />
            <img src={oven} alt="Four à feu de bois" loading="lazy" width={1600} height={1072} className="absolute -bottom-10 -right-6 hidden w-2/3 rounded-2xl border-4 border-background shadow-[var(--shadow-warm)] sm:block" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-primary">L'Atelier 41</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Un lieu chaleureux, une équipe passionnée.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Au cœur de Châteaubriant, Jane, Sébastien, Kévin et toute l'équipe vous accueillent dans une ambiance conviviale. L'été, profitez de notre terrasse-jardin à l'arrière, idéale pour vos soirées.
            </p>
            <ul className="mt-8 grid gap-3 text-sm">
              {["Réservation conseillée le week-end", "Terrasse extérieure aux beaux jours", "Menu enfant", "Pizzas à emporter"].map((p) => (
                <li key={p} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-primary" />{p}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/a-propos" className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background hover:opacity-90">
                Notre histoire
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-secondary">
                <MapPin className="h-4 w-4" /> Nous trouver
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[oklch(0.16_0.015_50)] text-[oklch(0.95_0.012_80)]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col items-center text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-accent">Avis clients</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl">Ils ont vécu l'expérience</h2>
            <div className="mt-5 flex items-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
              <span className="ml-2 text-sm text-white/70">4,5 / 5 sur Google</span>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Isabelle Laurent", text: "Bon accueil et les pizzas sont très bonnes. Endroit agréable et calme, je recommande." },
              { name: "Vincent Boulet", text: "Une belle découverte sur Châteaubriant. Très bonne pizza et serveur agréable, je reviendrai." },
              { name: "Lidro Like", text: "Une équipe gentille, un accueil toujours agréable et une cuisine qui a du sens." },
              { name: "Lucie Gasc", text: "Nous avons beaucoup apprécié les pizzas — généreuses ! — et le menu enfant a ravi notre fille." },
              { name: "Django Twiss", text: "Excellent restaurant, les pizzas sont topissime, cuites au feu de bois ! Ce qui se fait rare." },
              { name: "Marie Lemaire", text: "Jamais déçue par la qualité. Pizzas délicieuses, mention spéciale pour la Pêcheur." },
            ].map((t) => (
              <figure key={t.name} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.07]">
                <Quote className="h-8 w-8 text-accent/70" />
                <blockquote className="mt-3 text-[15px] leading-relaxed text-white/85">"{t.text}"</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 font-display text-accent">
                    {t.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-primary">Nos formules</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">Des prix justes, transparents</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Profitez de tarifs étudiés pour le déjeuner comme pour vos soirées entre amis.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { name: "Menu Midi", price: "14", desc: "Du mardi au vendredi", items: ["Pizza ou plat du jour", "Boisson 25 cl", "Café gourmand"] },
            { name: "Menu Atelier", price: "24", desc: "Le plus apprécié", items: ["Entrée au choix", "Pizza signature ou pâtes", "Dessert maison", "1 verre de vin"], featured: true },
            { name: "Menu Enfant", price: "9", desc: "Jusqu'à 10 ans", items: ["Mini pizza ou pâtes", "Boisson", "Boule de glace"] },
          ].map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-8 transition hover:-translate-y-1 ${
                p.featured
                  ? "border-primary bg-foreground text-background shadow-[var(--shadow-warm)]"
                  : "border-border bg-card shadow-[var(--shadow-soft)]"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
                  Recommandé
                </span>
              )}
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-background/70" : "text-muted-foreground"}`}>{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl">{p.price}</span>
                <span className="text-lg">€</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.items.map((it) => (
                  <li key={it} className="flex items-start gap-2">
                    <span className={`mt-1 h-1.5 w-1.5 rounded-full ${p.featured ? "bg-accent" : "bg-primary"}`} />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="tel:+33240818575"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                  p.featured
                    ? "bg-accent text-accent-foreground hover:opacity-90"
                    : "bg-primary text-primary-foreground hover:opacity-90"
                }`}
              >
                <Phone className="h-4 w-4" /> Réserver
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground shadow-[var(--shadow-warm)] sm:px-16">
          <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <h2 className="relative font-display text-4xl sm:text-5xl">Envie d'une bonne pizza ce soir ?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-foreground/85">
            Réservez votre table ou commandez à emporter — on s'occupe du reste.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+33240818575" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground hover:scale-[1.03] transition-transform">
              <Phone className="h-5 w-5" /> Appeler maintenant
            </a>
            <Link to="/zones" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-base font-semibold hover:bg-white/10">
              Zones de service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
