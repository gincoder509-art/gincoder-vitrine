'use client';

import React from 'react';
import { LanguageSwitcher } from '@/components/language-switcher';
import Link from 'next/link';
import Image from 'next/image';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const navLinks = [
  { href: '/#presentation', label: 'Présentation' },
  { href: '/#offers', label: 'Services' },
  { href: '/#demo', label: 'Fonctionnement' },
  {
    href: 'https://portfolio.gincoder.online/fr',
    label: 'Portfolio',
    external: true,
  },
  { href: '/prix-site-vitrine-haiti', label: 'Prix' }, { href: '/#contact', label: 'Contact' },
];

export function Header() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Image
            src="/assets/Logo.png"
            alt="Gincoder Logo"
            width={28}
            height={28}
            className="h-7 w-7"
          />
          <span className="hidden font-bold sm:inline-block">
            Gincoder M-S
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <LanguageSwitcher />
          <Button asChild className="hidden sm:flex">
            <Link href="/#cta">Commander</Link>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
              </SheetHeader>
              <div className="p-6">
                <Link
                  href="/"
                  className="mb-8 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <Image
                    src="/assets/Logo.png"
                    alt="Gincoder Logo"
                    width={28}
                    height={28}
                    className="mr-2 h-7 w-7"
                  />
                  <span className="font-bold">
                    Gincoder Multi-Service
                  </span>
                </Link>
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setIsOpen(false)}
                      className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <Button asChild className="mt-8 w-full">
                  <Link href="/#cta" onClick={() => setIsOpen(false)}>
                    Commander
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
