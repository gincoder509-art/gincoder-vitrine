import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { WhatsAppLink } from '@/components/whatsapp-link';
import { CheckCircle, Info, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: "Prix d'un site vitrine en Haïti — Gincoder",
  description:
    "Grille officielle : une page à 18 000 HTG, un site complet à 32 000 HTG, sur mesure à partir de 55 000 HTG. Ce qui est inclus, ce qui coûte en plus, et comment se passe le paiement.",
  alternates: { canonical: 'https://gincoder.online/prix-site-vitrine-haiti' },
  openGraph: {
    title: "Prix d'un site vitrine en Haïti — Gincoder",
    description:
      'Grille officielle : 18 000 / 32 000 / 55 000 HTG. Ce qui est inclus et ce qui coûte en plus.',
    url: 'https://gincoder.online/prix-site-vitrine-haiti',
    type: 'website',
  },
};

const formules = [
  {
    nom: 'Essentiel',
    prix: '18 000 HTG',
    desc: 'Une page. Un lien. Un QR code.',
    items: [
      '1 page complète (menu, présentation ou catalogue)',
      'Adaptée au téléphone',
      'Bouton WhatsApp et bouton d’appel',
      'QR code en haute résolution',
      'Livrée en 7 jours après réception des contenus',
    ],
  },
  {
    nom: 'Pro',
    prix: '32 000 HTG',
    desc: 'Pour montrer vos produits et recevoir les commandes.',
    items: [
      'Jusqu’à 5 pages',
      'Galerie photos ou menu complet',
      'Formulaire de contact',
      'QR code + affiche prête à imprimer',
      'Deux retouches après livraison',
    ],
  },
  {
    nom: 'Sur mesure',
    prix: '55 000 HTG et plus',
    desc: 'Catalogue, réservation, espace d’administration.',
    items: [
      'Catalogue produits ou système de réservation',
      'Plusieurs langues si nécessaire',
      'Espace d’administration pour modifier vous-même',
      'Intégration paiement ou livraison',
      'Devis détaillé sous 48 h',
    ],
  },
];

const faq = [
  [
    'Le nom de domaine et l’hébergement, c’est compris ?',
    'Pas dans le prix de base, et je préfère le dire clairement. Un nom de domaine coûte environ 10 à 15 dollars par an, l’hébergement d’un site vitrine est gratuit sur les plateformes que j’utilise. Vous restez propriétaire du domaine : il est acheté à votre nom, pas au mien.',
  ],
  [
    'Combien coûte la deuxième année ?',
    'Le renouvellement du domaine, et rien d’autre si votre site reste un site vitrine. Pas d’abonnement mensuel obligatoire. Les modifications de contenu sont facturées à la demande, ou incluses si vous prenez un suivi.',
  ],
  [
    'Quelle différence entre un modèle et du sur-mesure ?',
    'Un modèle, c’est un site qui existe déjà : je remplace les photos, les textes et les couleurs, et ça va vite parce que la structure est faite. Le sur-mesure, c’est quand votre besoin n’existe nulle part — un catalogue avec stock, une réservation avec calendrier, un espace client. Un modèle ne coûte pas moins cher parce qu’il est plus simple : il coûte moins cher parce qu’il est déjà construit.',
  ],
  [
    'Qui fournit les photos et les textes ?',
    'Vous, en général. Si vous n’en avez pas, je peux venir prendre les photos dans la zone du Cap-Haïtien, ou utiliser des images de votre métier en attendant. Les textes, je peux les écrire à partir de ce que vous me racontez.',
  ],
  [
    'Combien de temps ça prend vraiment ?',
    'Essentiel : 7 jours après réception de vos contenus. Pro : 7 à 10 jours. Sur mesure : à voir selon le projet, mais un devis précis sous 48 h. Le délai part du moment où j’ai vos photos et vos textes, pas du moment où vous payez.',
  ],
  [
    'Et si je ne suis pas content ?',
    'Vous voyez le site en ligne avant la livraison finale. La seconde moitié du paiement n’est due qu’après votre validation.',
  ],
];

export default function Page() {
  return (
    <main className="pt-24">
      <section className="py-16 sm:py-24">
        <div className="container max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
            Prix d'un site vitrine en Haïti
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Voici ma grille, complète et sans surprise. Les prix sont en gourdes, le
            paiement se fait en deux fois, et le délai commence quand je reçois vos contenus.
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 flex-none" />
            <p>
              Pour les clients hors d'Haïti, les tarifs sont en dollars ou en euros.
              Ce sont deux marchés différents avec deux coûts de la vie différents —
              je préfère l'écrire que de le cacher.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container max-w-5xl">
          <div className="grid gap-6 md:grid-cols-3">
            {formules.map((f, i) => (
              <div
                key={f.nom}
                className={
                  'flex flex-col rounded-2xl border p-6 ' +
                  (i === 1 ? 'border-emerald-600 shadow-lg shadow-emerald-600/10' : '')
                }
              >
                {i === 1 && (
                  <span className="mb-3 w-fit rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                    Le plus demandé
                  </span>
                )}
                <h2 className="text-xl font-bold">{f.nom}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                <div className="mt-4 text-2xl font-bold text-emerald-700">{f.prix}</div>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                  {f.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-emerald-600" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={i === 1 ? 'default' : 'outline'}>
                  <WhatsAppLink
                    href={`https://wa.me/50944539500?text=${encodeURIComponent(
                      `Bonjour, je veux la formule ${f.nom} (${f.prix}). Mon commerce est a : `
                    )}`}
                    offer={f.nom}
                  >
                    Demander un devis
                  </WhatsAppLink>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Questions fréquentes</h2>
          <div className="mt-6 space-y-4">
            {faq.map(([q, a]) => (
              <details key={q} className="rounded-xl border bg-background p-5">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Voir avant de payer</h2>
          <p className="mt-3 text-muted-foreground">
            Neuf démos sont en ligne, toutes cliquables. Vous pouvez ouvrir celle de votre
            métier et juger la qualité avant même de me parler.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="https://portfolio.gincoder.online/fr" target="_blank" rel="noopener noreferrer">
                Voir les démos <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/cap-haitien">Création de site au Cap-Haïtien</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
