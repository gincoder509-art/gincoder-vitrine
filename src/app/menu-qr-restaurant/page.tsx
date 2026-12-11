import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, QrCode, ShoppingBag, ArrowRight, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Menu QR pour restaurant en Haïti — Gincoder',
  description:
    "Un menu numérique pour votre restaurant : le client scanne un QR code et voit vos plats, vos prix et un bouton pour commander sur WhatsApp. À partir de 18 000 HTG, livré en une semaine.",
  alternates: { canonical: 'https://gincoder.online/menu-qr-restaurant' },
  openGraph: {
    title: 'Menu QR pour restaurant en Haïti — Gincoder',
    description:
      'Menu numérique, QR code sur les tables, commande WhatsApp. À partir de 18 000 HTG.',
    url: 'https://gincoder.online/menu-qr-restaurant',
    type: 'website',
  },
};

export default function Page() {
  return (
    <main className="pt-24">
      <section className="py-16 sm:py-24">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <QrCode className="h-4 w-4" /> Restaurants · Traiteurs · Pâtisseries
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl">
            Un menu QR pour votre restaurant
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Un client s'assied, il scanne le QR code sur la table, il voit vos plats avec
            les prix. S'il veut commander, un bouton ouvre WhatsApp avec le message déjà
            écrit. Plus besoin de réimprimer un menu chaque fois que le prix d'un plat change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="https://wa.me/50944539500?text=Bonjour%2C%20je%20veux%20un%20menu%20QR%20pour%20mon%20restaurant.">
                Demander un devis <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://ecf-worspace.github.io/vitrines/restaurant/" target="_blank" rel="noopener noreferrer">
                Voir le modèle restaurant
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Ce que le client voit en scannant</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              'Vos plats, organisés par catégorie',
              'Les prix, à jour',
              'Une photo quand vous en avez une',
              'Vos horaires et votre adresse',
              'Un bouton « commander sur WhatsApp »',
              'Une page qui s\'ouvre vite, même en 3G',
            ].map((i) => (
              <li key={i} className="flex gap-2 text-muted-foreground">
                <CheckCircle className="mt-1 h-4 w-4 flex-none text-emerald-600" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Ce que ça coûte</h2>
          <p className="mt-3 text-muted-foreground">
            Un menu QR seul démarre à <strong>18 000 HTG</strong>. Si vous voulez aussi la
            présentation du restaurant, la galerie de plats et le formulaire de réservation,
            c'est la formule Pro à <strong>32 000 HTG</strong>.
          </p>
          <p className="mt-3 text-muted-foreground">
            Les modifications de prix et de plats sont simples à faire : je vous montre
            comment, ou vous me les envoyez sur WhatsApp et je m'en occupe.
          </p>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container max-w-4xl">
          <div className="flex items-start gap-3 rounded-xl border border-amber-300/60 bg-amber-50 p-5 text-amber-900">
            <AlertTriangle className="mt-0.5 h-5 w-5 flex-none" />
            <div>
              <h2 className="font-semibold">Un menu n'est pas une boutique</h2>
              <p className="mt-2 text-sm">
                Un menu avec un bouton WhatsApp permet au client de vous écrire.
                Il ne prend pas la commande tout seul, ne gère pas les paiements en ligne
                et ne remplace pas un service de livraison. Si vous voulez vendre en ligne
                avec paiement, c'est un autre projet — et un autre budget. Je vous le dis
                avant, pas après.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Le QR code : ce qu'il faut savoir</h2>
          <p className="mt-4 text-muted-foreground">
            Le QR code que je fournis est <strong>statique</strong> : il pointe vers une adresse
            fixe. C'est gratuit à générer, mais si un jour vous changez cette adresse,
            il faut réimprimer les affiches. Je vous le dis clairement plutôt que de vous
            vendre un « QR dynamique » qui n'en est pas un.
          </p>
          <p className="mt-3 text-muted-foreground">
            Je vous fournis le QR en image haute résolution, testé sur une épreuve imprimée
            avant que vous ne lanciez l'impression de vos tables.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="https://wa.me/50944539500?text=Bonjour%2C%20je%20veux%20un%20menu%20QR.%20Mon%20restaurant%20est%20%C3%A0%20%3A">
                <ShoppingBag className="mr-2 h-4 w-4" /> Parler de mon menu
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/prix-site-vitrine-haiti">Voir tous les prix</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
