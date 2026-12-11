import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, MapPin, Clock, MessageSquare, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Création de site web au Cap-Haïtien — Gincoder',
  description:
    "Sites web pour restaurants, boutiques, écoles et cliniques du Cap-Haïtien et de Limonade. À partir de 18 000 HTG, en ligne en 7 jours. Démo gratuite, QR code et bouton WhatsApp inclus.",
  alternates: { canonical: 'https://gincoder.online/cap-haitien' },
  openGraph: {
    title: 'Création de site web au Cap-Haïtien — Gincoder',
    description:
      'Sites web pour les commerces du Cap-Haïtien et de Limonade. À partir de 18 000 HTG, livré en 7 jours.',
    url: 'https://gincoder.online/cap-haitien',
    type: 'website',
  },
};

const inclus = [
  'Une page ou un site complet, selon la formule',
  'Vos photos, vos textes, vos horaires',
  'Bouton WhatsApp avec message déjà écrit',
  'QR code prêt à imprimer, testé sur papier',
  'Mise en ligne et explication du nom de domaine',
  'Retouches après livraison',
];

const etapes = [
  ['Vous choisissez un modèle', 'Neuf démos sont en ligne. Vous ouvrez celle qui ressemble à votre métier.'],
  ['Vous envoyez vos contenus', 'Photos, textes, numéro WhatsApp. Un message suffit.'],
  ['Je construis', 'Trois à cinq jours selon la formule. Vous voyez le site en ligne avant tout le monde.'],
  ['Vous validez, ça part en ligne', 'Votre adresse, votre QR, votre affiche.'],
];

export default function Page() {
  return (
    <main className="pt-24">
      <section className="py-16 sm:py-24">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> Cap-Haïtien · Limonade · Nord
          </div>
          <h1 className="mt-4 text-4xl font-bold tracking-tighter sm:text-5xl">
            Création de site web au Cap-Haïtien
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Je fais des sites pour les restaurants, boutiques, écoles, cliniques et salons
            du Cap-Haïtien et de Limonade. Vous choisissez un modèle, j'y mets vos photos
            et votre nom, et votre commerce est en ligne en une semaine.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border px-3 py-1">À partir de 18 000 HTG</span>
            <span className="rounded-full border px-3 py-1">En ligne en 7 jours</span>
            <span className="rounded-full border px-3 py-1">Paiement MonCash · NatCash</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <a href="https://portfolio.gincoder.online/fr" target="_blank" rel="noopener noreferrer">
                Voir les neuf démos <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://wa.me/50944539500?text=Bonjour%2C%20je%20suis%20au%20Cap-Ha%C3%AFtien%20et%20je%20veux%20un%20site%20pour%20mon%20commerce.">
                Écrire sur WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Ce qui est compris dans le prix</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {inclus.map((i) => (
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
          <h2 className="text-2xl font-bold sm:text-3xl">Comment ça se passe</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {etapes.map(([t, d], i) => (
              <div key={t} className="rounded-xl border p-5">
                <div className="text-sm font-bold text-emerald-700">Étape {i + 1}</div>
                <h3 className="mt-1 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Pourquoi travailler avec quelqu'un de la région</h2>
          <p className="mt-4 text-muted-foreground">
            Je suis à Limonade, à quinze minutes du Cap. Ça veut dire que je peux passer
            voir votre commerce, prendre les photos moi-même si vous n'en avez pas,
            et que vous n'avez pas à attendre qu'un prestataire à l'étranger se réveille
            dans un autre fuseau horaire pour vous répondre.
          </p>
          <p className="mt-3 text-muted-foreground">
            Je travaille aussi avec les imprimeries de la zone : vous pouvez faire imprimer
            votre affiche avec le QR code de votre site chez votre imprimeur habituel.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="https://wa.me/50944539500?text=Bonjour%2C%20je%20suis%20au%20Cap-Ha%C3%AFtien.%20Pouvez-vous%20passer%20voir%20mon%20commerce%20%3F">
                <MessageSquare className="mr-2 h-4 w-4" /> Demander une visite
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/prix-site-vitrine-haiti">Voir les prix détaillés</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Questions fréquentes</h2>
          <div className="mt-6 space-y-4">
            <details className="rounded-xl border p-5">
              <summary className="cursor-pointer font-semibold">Est-ce que je dois payer tout de suite ?</summary>
              <p className="mt-2 text-sm text-muted-foreground">
                Non. La moitié à la commande, le reste à la livraison. Si le site ne vous
                plaît pas à la première version, vous ne payez pas la seconde moitié.
              </p>
            </details>
            <details className="rounded-xl border p-5">
              <summary className="cursor-pointer font-semibold">Je n'ai pas de photos, c'est un problème ?</summary>
              <p className="mt-2 text-sm text-muted-foreground">
                Non. Soit je viens les prendre, soit on utilise des images de votre métier
                en attendant que vous ayez les vôtres.
              </p>
            </details>
            <details className="rounded-xl border p-5">
              <summary className="cursor-pointer font-semibold">Et si je n'ai pas de nom de domaine ?</summary>
              <p className="mt-2 text-sm text-muted-foreground">
                On peut commencer avec une adresse gratuite, ou j'achète un domaine pour
                vous et je vous explique comment le garder à votre nom.
              </p>
            </details>
            <details className="rounded-xl border p-5">
              <summary className="cursor-pointer font-semibold">Vous travaillez aussi en dehors du Cap-Haïtien ?</summary>
              <p className="mt-2 text-sm text-muted-foreground">
                Oui, dans tout le Nord, et à distance partout en Haïti. Le déplacement
                n'est nécessaire que si vous voulez que je prenne les photos.
              </p>
            </details>
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" /> Je réponds sur WhatsApp dans la journée.
          </p>
        </div>
      </section>
    </main>
  );
}
