'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LOCALES = [
  { code: 'fr', label: 'FR', href: '/' },
  { code: 'ht', label: 'HT', href: '/ht' },
] as const;

/**
 * Sélecteur de langue de la vitrine.
 * Le français est servi à la racine, le kreyòl sur /ht.
 */
export function LanguageSwitcher() {
  const pathname = usePathname() || '/';
  const isHt = pathname === '/ht' || pathname.startsWith('/ht/');

  return (
    <div
      className="mr-2 hidden items-center gap-1 rounded-full border border-border/60 p-1 sm:flex"
      aria-label="Langue"
    >
      {LOCALES.map((l) => {
        const active = l.code === 'ht' ? isHt : !isHt;
        return (
          <Link
            key={l.code}
            href={l.href}
            aria-current={active ? 'true' : undefined}
            className={
              'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ' +
              (active
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground')
            }
          >
            {l.label}
          </Link>
        );
      })}
    </div>
  );
}
