'use client';

import { Analytics as VercelAnalytics } from '@vercel/analytics/next';

/**
 * Analytique du site.
 * Vercel Web Analytics : pages vues, visiteurs, sources, appareils.
 * Aucun cookie, aucune donnée personnelle, conforme RGPD par défaut.
 */
export function Analytics() {
  return <VercelAnalytics />;
}
