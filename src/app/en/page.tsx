import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  QrCode,
  Store,
  WifiOff,
  ArrowRight,
  MessageSquare,
  Laptop,
  Package,
  HelpCircle,
} from 'lucide-react';
import { siteConfig } from '@/config/site';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: `Websites for businesses in Cap-Haïtien`,
  description:
    "Websites for restaurants, shops, schools and clinics in Limonade and Cap-Haïtien. From 18 000 HTG, online in one week. QR code and WhatsApp button included.",
  alternates: {
    canonical: 'https://gincoder.online/en',
    languages: {
      fr: 'https://gincoder.online',
      en: 'https://gincoder.online/en',
      ht: 'https://gincoder.online/ht',
      'x-default': 'https://gincoder.online',
    },
  },
  openGraph: {
    title: 'Websites for businesses in Cap-Haïtien',
    description: 'A website for your business. From 18 000 HTG, online in one week.',
    url: 'https://gincoder.online/en',
    locale: 'en_US',
    type: 'website',
  },
};

const WA = (text: string) => `https://wa.me/50944539500?text=${encodeURIComponent(text)}`;

const pake = [
  {
    non: 'Essential',
    pri: '18 000 HTG',
    deskripsyon: 'One page. One link. One QR code.',
    bagay: [
      '1 complete page (menu, presentation or catalogue)',
      'Works on phones',
      'WhatsApp and call buttons',
      'QR code ready to print',
      'Delivered in 7 days after I receive your content',
    ],
  },
  {
    non: 'Pro',
    pri: '32 000 HTG',
    deskripsyon: 'To show your products and take orders.',
    bagay: [
      'Up to 5 pages',
      'Photo gallery or full menu',
      'Contact form',
      'QR code + poster ready to print',
      'Two revisions after delivery',
    ],
  },
  {
    non: 'Custom',
    pri: '55 000 HTG and up',
    deskripsyon: 'Catalogue, booking, admin area.',
    bagay: [
      'Product catalogue or booking',
      'Multiple languages if needed',
      'An area where you edit it yourself',
      'Payment or delivery integration',
      'Detailed quote within 48 hours',
    ],
  },
];

const demos = [
  ['Restaurant', 'https://ecf-worspace.github.io/vitrines/restaurant/'],
  ['Shop', 'https://ecf-worspace.github.io/vitrines/boutique/'],
  ['Barber shop', 'https://ecf-worspace.github.io/vitrines/barber/'],
  ['Clinic', 'https://ecf-worspace.github.io/vitrines/clinique/'],
  ['School', 'https://ecf-worspace.github.io/vitrines/ecole/'],
  ['Church', 'https://ecf-worspace.github.io/vitrines/eglise/'],
];

const sevis = [
  {
    ikòn: <Laptop className="h-7 w-7 text-primary" />,
    tit: 'A website for your business',
    tèks:
      "One page showing what you sell, your opening hours and your photos. It opens fast on a phone, even on a weak connection.",
  },
  {
    ikòn: <QrCode className="h-7 w-7 text-primary" />,
    tit: 'Custom QR code',
    tèks:
      'A QR code with your logo, ready to print. The customer scans it and lands on your site, or straight on your WhatsApp.',
  },
  {
    ikòn: <Package className="h-7 w-7 text-primary" />,
    tit: 'I handle everything',
    tèks:
      "Photos, texts, going live, the QR code and the poster. You install nothing, you understand no technical detail.",
  },
];

const kesyon = [
  [
    'I already have a Facebook page. Why a website?',
    "A Facebook page is a place you rent: Facebook decides what appears and who sees it. A website is your own. It shows up when a customer searches your business name on Google, and it holds your opening hours, your number and your photos. The two work well together.",
  ],
  [
    'How long does it take?',
    "Seven days after I receive your photos, texts and number. The clock starts when I have everything, not when you pay.",
  ],
  [
    'Does the QR code expire?',
    "No. The QR code is permanent and has no monthly fee. It works as long as the site is online. But it is static: if the site address changes, you must print a new one. I tell you that upfront rather than sell you something untrue.",
  ],
  [
    'Can I edit the site myself?',
    "For the Pro and Custom packages, yes: I can add an admin area and show you how. For Essential, you send me the changes on WhatsApp and I do them.",
  ],
  [
    'Is this right for a small business?',
    'It depends on what the business brings in. A restaurant with customers every day, a private clinic, a school with 200 pupils — yes. A street vendor selling two things a day — maybe not the right moment.',
  ],
  [
    'Who owns the domain name?',
    "You do. The domain is bought in your name, not mine. It costs about 10 to 15 dollars a year. So if one day you change provider, you take it with you.",
  ],
];

export default function HomeKreyol() {
  return (
    <main lang="en" className="flex flex-col">
      {/* HERO */}
      <section className="relative flex min-h-[760px] w-full flex-col items-center justify-center px-4 pb-20 pt-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/hero-resto.jpg"
            alt="Egzanp sit pou restoran"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/75 to-black/55" />
        </div>
        <div className="relative z-10 flex max-w-3xl flex-col items-center text-center text-white">
          <Image src="/assets/Logo.png" alt="Gincoder" width={96} height={96} className="mb-5 h-24 w-24" />
          <h1 className="text-4xl font-bold tracking-tighter md:text-6xl">
            Sit wèb pou komès ou, nan yon semèn
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200">
            Sit la, meni oswa katalòg la, ak kòd QR WhatsApp ou. Kòmanse nan
            <strong className="text-white"> 18 000 HTG</strong>. Anliy nan 7 jou apre m
            resevwa kontni w.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <a href={WA('Hello, I am interested in a website for my business.')}>
                <MessageSquare className="mr-2 h-5 w-5" /> Ekri m sou WhatsApp
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-white/50 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <a href="#demo">Gade yon egzanp</a>
            </Button>
          </div>
        </div>
      </section>

      {/* POUKISA */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            Why a website, if you already have a Facebook page?
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            A Facebook page is a place you rent. A website is your own. When a customer
            searches your business name on Google, they find a site with your hours, your
            photos and your number. And when they want to reach you, they don't type a
            number — they tap one button and write to you on WhatsApp.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['You look serious', 'A site tells the customer the business is real.'],
              ['They find you', 'On Google, when they type your business name.'],
              ['They message you at once', 'One button, with the message already written.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border p-5">
                <div className="font-semibold">{t}</div>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEVIS */}
      <section className="bg-muted/30 py-20">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Sa m fè</h2>
          <p className="mt-3 text-muted-foreground">Twa bagay, klè. San jagon.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {sevis.map((s) => (
              <div key={s.tit} className="rounded-xl border bg-background p-6">
                <div className="mb-3">{s.ikòn}</div>
                <h3 className="font-semibold">{s.tit}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.tèks}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIX */}
      <section id="prix" className="py-20">
        <div className="container max-w-5xl">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">What it costs</h2>
          <p className="mt-3 text-muted-foreground">
            Prices in gourdes. Paid in two parts: half when you order, half when you approve.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pake.map((p, i) => (
              <div
                key={p.non}
                className={
                  'flex flex-col rounded-2xl border bg-background p-6 ' +
                  (i === 1 ? 'border-primary shadow-lg shadow-primary/10' : '')
                }
              >
                {i === 1 && (
                  <span className="mb-3 w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
                    Pi mande a
                  </span>
                )}
                <h3 className="text-xl font-bold">{p.non}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.deskripsyon}</p>
                <div className="mt-4 text-2xl font-bold text-primary">{p.pri}</div>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-muted-foreground">
                  {p.bagay.map((b) => (
                    <li key={b} className="flex gap-2">
                      <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={i === 1 ? 'default' : 'outline'}>
                  <a href={WA(`Hello, I want the ${p.non} package (${p.pri}). My business is in: `)}>
                    Request a quote
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO */}
      <section id="demo" className="py-20">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">See before you pay</h2>
          <p className="mt-3 text-muted-foreground">
            Six examples that actually exist. Tap to open them.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {demos.map(([non, url]) => (
              <a
                key={non}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border p-4 transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{non}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* KIJAN SA MACHE */}
      <section className="bg-muted/30 py-20">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">How it works</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['1. You choose', 'You look at the examples and tell me which one you like.'],
              ['2. You send your content', 'Name, photos, texts, WhatsApp number. One message is enough.'],
              ['3. I build it', 'I put your content into the template and show you a live version.'],
              ['4. Your site is live', 'You get your address, your QR code and the link for WhatsApp and Facebook.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-xl border bg-background p-5">
                <div className="font-semibold">{t}</div>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KESYON */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tighter sm:text-4xl">
            <HelpCircle className="h-7 w-7 text-primary" /> Questions people ask me
          </h2>
          <Accordion type="single" collapsible className="mt-8 w-full">
            {kesyon.map(([q, a], i) => (
              <AccordionItem key={q} value={`k-${i}`}>
                <AccordionTrigger className="text-left">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* KONTAK */}
      <section id="kontak" className="bg-muted/30 py-20">
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Talk to me</h2>
          <p className="mt-3 text-muted-foreground">I answer on WhatsApp the same day.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <a href={WA('Hello, I would like to talk about a website for my business.')}>
                <MessageSquare className="mr-2 h-5 w-5" /> WhatsApp 44 53 95 00
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:+50941704583">Call 41 70 45 83</a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            <QrCode className="mr-1 inline h-4 w-4" />
            The QR code is included, ready to print for your tables or your shopfront.
          </p>
        </div>
      </section>

      {/* LYEN VÈ FRANSE */}
      <section className="border-t py-10">
        <div className="container max-w-3xl text-center text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Store className="h-4 w-4" />
            More comfortable in French?{' '}
            <Link className="underline" href="/">
              See the French version
            </Link>
          </span>
          <p className="mt-3 flex items-center justify-center gap-2">
            <WifiOff className="h-4 w-4" /> The site is light: it opens fast even on a weak connection.
          </p>
        </div>
      </section>
    </main>
  );
}
