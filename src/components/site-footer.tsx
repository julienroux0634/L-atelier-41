import { Link } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Instagram, Facebook } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-[oklch(0.16_0.015_50)] text-[oklch(0.92_0.015_80)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground font-display text-xl font-bold">
              41
            </span>
            <span className="font-display text-xl">L'Atelier 41</span>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Pizzeria artisanale au feu de bois à Châteaubriant. Produits frais, fait maison, ambiance chaleureuse.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full border border-white/15 p-2 hover:bg-white/10"><Facebook className="h-4 w-4" /></a>
            <a href="#" aria-label="Instagram" className="rounded-full border border-white/15 p-2 hover:bg-white/10"><Instagram className="h-4 w-4" /></a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base text-accent">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-accent" /> 41 Rue de la Libération, 44110 Châteaubriant</li>
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-accent" /> <a href="tel:+33240818575" className="hover:text-white">02 40 81 85 75</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-accent">Horaires</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li className="flex items-start gap-2"><Clock className="mt-0.5 h-4 w-4 text-accent shrink-0" />
              <span>
                Lun : 12h–14h, 19h–22h<br />
                Mar : 12h–14h<br />
                Mer : Fermé<br />
                Jeu : 12h–14h, 19h–22h<br />
                Ven : 12h–14h, 19h–22h<br />
                Sam : 12h–14h, 19h–22h<br />
                Dim : 19h–22h
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-accent">Navigation</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/75">
            <li><Link to="/" className="hover:text-white">Accueil</Link></li>
            <li><Link to="/carte" className="hover:text-white">Notre Carte</Link></li>
            <li><Link to="/a-propos" className="hover:text-white">À Propos</Link></li>
            <li><Link to="/zones" className="hover:text-white">Zones servies</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/50 lg:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} L'Atelier 41 — Tous droits réservés.</p>
          <p>Pizzeria à Châteaubriant · Feu de bois · Fait maison</p>
        </div>
      </div>
    </footer>
  );
}