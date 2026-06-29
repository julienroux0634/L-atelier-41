import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales — L'Atelier 41" },
      { name: "description", content: "Mentions légales du site L'Atelier 41, pizzeria à Châteaubriant." },
    ],
  }),
  component: Legal,
});

function Legal() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 lg:px-8 lg:py-32">
      <h1 className="font-display text-5xl">Mentions légales</h1>
      <div className="prose mt-10 space-y-8 text-foreground/90">
        <div>
          <h2 className="font-display text-2xl text-primary">Éditeur du site</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            L'Atelier 41<br />
            41 Rue de la Libération, 44110 Châteaubriant, France<br />
            Téléphone : 02 40 81 85 75<br />
            Email : contact@latelier41.fr
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Directeur de la publication</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">La direction de L'Atelier 41.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Hébergement</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Ce site est hébergé par Lovable. Pour toute information, merci de nous contacter directement.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Propriété intellectuelle</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            L'ensemble des éléments présents sur ce site (textes, images, logos, identité graphique) est protégé par le droit d'auteur. Toute reproduction, totale ou partielle, est interdite sans accord écrit préalable.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Données personnelles</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification et de suppression des données vous concernant. Pour exercer ce droit, contactez-nous à contact@latelier41.fr.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Cookies</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Ce site utilise uniquement des cookies techniques nécessaires à son bon fonctionnement.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-primary">Crédits photos</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Photos illustratives — L'Atelier 41 & génération d'images.
          </p>
        </div>
      </div>
    </section>
  );
}