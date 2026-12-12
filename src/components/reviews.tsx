'use client';

import { useEffect, useState } from 'react';

type Review = {
  id: string;
  display_name: string;
  rating: number;
  body: string;
  project_type: string | null;
  project_url: string | null;
};

/**
 * Avis clients vérifiés.
 * Ne s'affiche que s'il existe au moins un avis publié : jamais de section vide.
 */
export function Reviews() {
  const [reviews, setReviews] = useState<Review[] | null>(null);

  useEffect(() => {
    fetch('https://analytics.gincoder.online/api/reviews')
      .then((r) => r.json())
      .then((d) => setReviews(Array.isArray(d.reviews) ? d.reviews : []))
      .catch(() => setReviews([]));
  }, []);

  if (!reviews || reviews.length === 0) return null;

  return (
    <section id="avis" className="bg-muted/30 py-16">
      <div className="container max-w-4xl">
        <h2 className="text-2xl font-bold sm:text-3xl">Ce qu'en disent les clients</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Avis laissés par des clients après livraison. Publiés après relecture — pour écarter
          le spam, pas les critiques.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {reviews.map((r) => (
            <blockquote key={r.id} className="rounded-xl border bg-background p-5">
              <div className="text-lg tracking-wide text-emerald-600">
                {'★'.repeat(r.rating)}
                <span className="text-muted-foreground/40">{'★'.repeat(5 - r.rating)}</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground" style={{ whiteSpace: 'pre-wrap' }}>
                {r.body}
              </p>
              <footer className="mt-4 text-sm font-semibold">
                {r.display_name}
                {r.project_type && (
                  <span className="ml-2 font-normal text-muted-foreground">— {r.project_type}</span>
                )}
                {r.project_url && (
                  <a
                    href={r.project_url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="ml-2 font-normal text-primary underline"
                  >
                    voir le site
                  </a>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
