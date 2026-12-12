'use client';

import { track } from '@vercel/analytics';

type Props = {
  href: string;
  offer: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Lien WhatsApp qui enregistre un événement personnalisé.
 * Permet de savoir quelle offre déclenche une conversation,
 * et non seulement combien de personnes ont vu la page.
 */
export function WhatsAppLink({ href, offer, className, children }: Props) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { offer })}
    >
      {children}
    </a>
  );
}
