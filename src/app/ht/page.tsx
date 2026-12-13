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
  title: `Sit wèb pou komès nan Kap Ayisyen`,
  description:
    "Sit entènèt pou restoran, boutik, lekòl ak klinik nan Limonad ak Kap Ayisyen. Kòmanse nan 18 000 HTG, anliy nan yon semèn. Kòd QR ak bouton WhatsApp ladan l.",
  alternates: {
    canonical: 'https://gincoder.online/ht',
    languages: {
      fr: 'https://gincoder.online',
      ht: 'https://gincoder.online/ht',
      'x-default': 'https://gincoder.online',
    },
  },
  openGraph: {
    title: 'Sit wèb pou komès nan Kap Ayisyen',
    description: 'Sit entènèt pou komès ou. Kòmanse nan 18 000 HTG, anliy nan yon semèn.',
    url: 'https://gincoder.online/ht',
    locale: 'ht_HT',
    type: 'website',
  },
};

const WA = (text: string) => `https://wa.me/50944539500?text=${encodeURIComponent(text)}`;

const pake = [
  {
    non: 'Esansyèl',
    pri: '18 000 HTG',
    deskripsyon: 'Yon paj. Yon lyen. Yon kòd QR.',
    bagay: [
      '1 paj konplè (meni, prezantasyon oswa katalòg)',
      'Bon sou telefòn',
      'Bouton WhatsApp ak bouton apèl',
      'Kòd QR ou ka enprime',
      'Livre nan 7 jou apre m resevwa kontni w',
    ],
  },
  {
    non: 'Pro',
    pri: '32 000 HTG',
    deskripsyon: 'Pou montre pwodwi w epi resevwa kòmand.',
    bagay: [
      'Jiska 5 paj',
      'Galri foto oswa meni konplè',
      'Fòm kontak',
      'Kòd QR + afich pare pou enprime',
      'De retouch apre livrezon',
    ],
  },
  {
    non: 'Sou mezi',
    pri: '55 000 HTG ak plis',
    deskripsyon: 'Katalòg, rezèvasyon, espas administrasyon.',
    bagay: [
      'Katalòg pwodwi oswa rezèvasyon',
      'Plizyè lang si sa nesesè',
      'Espas pou w modifye tèt ou',
      'Entegrasyon peman oswa livrezon',
      'Devi detaye nan 48 è',
    ],
  },
];

const demos = [
  ['Restoran', 'https://ecf-worspace.github.io/vitrines/restaurant/'],
  ['Boutik', 'https://ecf-worspace.github.io/vitrines/boutique/'],
  ['Salon kwafè', 'https://ecf-worspace.github.io/vitrines/barber/'],
  ['Klinik', 'https://ecf-worspace.github.io/vitrines/clinique/'],
  ['Lekòl', 'https://ecf-worspace.github.io/vitrines/ecole/'],
  ['Legliz', 'https://ecf-worspace.github.io/vitrines/eglise/'],
];

const sevis = [
  {
    ikòn: <Laptop className="h-7 w-7 text-primary" />,
    tit: 'Sit pou komès ou',
    tèks:
      "Yon paj ki montre sa w ap vann, orè w ak foto w. Li ouvri vit sou yon telefòn, menm sou yon koneksyon fèb.",
  },
  {
    ikòn: <QrCode className="h-7 w-7 text-primary" />,
    tit: 'Kòd QR pèsonalize',
    tèks:
      'Yon kòd QR ak logo w, pare pou enprime. Kliyan an skane l epi li rive sou sit ou oswa dirèk sou WhatsApp ou.',
  },
  {
    ikòn: <Package className="h-7 w-7 text-primary" />,
    tit: 'Mwen pran tout bagay an chaj',
    tèks:
      "Foto, tèks, mise anliy, kòd QR a ak afich la. Ou pa bezwen enstale anyen, ou pa bezwen konprann anyen nan teknik.",
  },
];

const kesyon = [
  [
    'Mwen gen yon paj Facebook deja. Poukisa yon sit ?',
    "Yon paj Facebook se yon kote ou prete : se Facebook ki deside sa w wè ak ki moun ki wè l. Yon sit se lakay ou. Li parèt lè yon kliyan chèche non komès ou sou Google, epi li gen orè w, nimewo w ak foto w. De a bon ansanm.",
  ],
  [
    'Konbyen tan sa pran ?',
    "Sèt jou apre m resevwa foto w, tèks ou ak nimewo w. Dat la kòmanse lè m gen tout bagay, se pa lè w peye.",
  ],
  [
    'Kòd QR a gen yon dat ekspirasyon ?',
    "Non. Kòd QR a pèmanan e li pa gen frè chak mwa. Li mache toutotan sit la anliy. Men li estatik : si w chanje adrès sit la, fò w enprime yon lòt. Mwen di w sa davans pito m vann ou yon bagay ki pa vre.",
  ],
  [
    'Mwen ka modifye sit la toudwa ?',
    "Pou pake Pro ak Sou mezi, wi : mwen ka mete yon espas administrasyon epi m montre w kijan. Pou pake Esansyèl, ou voye chanjman yo ban mwen sou WhatsApp epi m fè yo.",
  ],
  [
    'Eske sa bon pou yon ti biznis ?',
    'Sa depann de sa biznis la rantre. Yon restoran ki gen kliyan chak jou, yon klinik prive, yon lekòl ki gen 200 elèv — wi. Yon ti vant dan lari ki vann de bagay pa jou — petèt se pa moman an.',
  ],
  [
    'Ki moun ki gen non domèn nan ?',
    "Ou. Domèn nan achte nan non w, se pa nan non mwen. Li koute anviwon 10 a 15 dola pa ane. Konsa, si yon jou ou vle chanje founisè, ou pote l ale avè w.",
  ],
];

export default function HomeKreyol() {
  return (
    <main lang="ht" className="flex flex-col">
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
              <a href={WA('Bonjou, mwen enterese nan yon sit pou komès mwen.')}>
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
            Poukisa yon sit, si w gen yon paj Facebook deja ?
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Yon paj Facebook se yon kote ou prete. Yon sit, se lakay ou. Lè yon kliyan
            chèche non komès ou sou Google, li jwenn yon sit ki gen orè w, foto w ak
            nimewo w. Epi lè li pèdi w, li pa bezwen tape nimewo a — li klike sou yon
            bouton epi li ekri w sou WhatsApp.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Ou parèt serye', 'Yon sit di kliyan an komès la egziste tout bon.'],
              ['Li jwenn ou', 'Sou Google, lè l tape non biznis ou.'],
              ['Li ekri w touswit', 'Yon bouton, yon mesaj ki gentan ekri.'],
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
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Konbyen sa koute</h2>
          <p className="mt-3 text-muted-foreground">
            Pri an an goud. Peman an de fwa : mwatye lè w kòmande, mwatye lè w valide.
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
                  <a href={WA(`Bonjou, mwen vle pake ${p.non} (${p.pri}). Komès mwen ye nan : `)}>
                    Mande yon devi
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
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Gade anvan w peye</h2>
          <p className="mt-3 text-muted-foreground">
            Sis egzanp ki egziste tout bon. Klike pou w ouvri yo.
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
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Kijan sa mache</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['1. Ou chwazi', 'Ou gade egzanp yo epi ou di m ki youn ou renmen.'],
              ['2. Ou voye kontni w', 'Non, foto, tèks, nimewo WhatsApp. Yon sèl mesaj sifi.'],
              ['3. Mwen bati l', 'Mwen mete kontni w nan modèl la epi m montre w yon vèsyon anliy.'],
              ['4. Sit la anliy', 'Ou resevwa adrès ou, kòd QR ou ak lyen pou WhatsApp ak Facebook.'],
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
            <HelpCircle className="h-7 w-7 text-primary" /> Kesyon moun poze m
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
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Pale avè m</h2>
          <p className="mt-3 text-muted-foreground">Mwen reponn sou WhatsApp nan jounen an.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <a href={WA('Bonjou, mwen ta renmen pale de yon sit pou komès mwen.')}>
                <MessageSquare className="mr-2 h-5 w-5" /> WhatsApp 44 53 95 00
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="tel:+50941704583">Rele 41 70 45 83</a>
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            <QrCode className="mr-1 inline h-4 w-4" />
            Kòd QR a toujou disponib pou w enprime sou tab ou vitrin ou.
          </p>
        </div>
      </section>

      {/* LYEN VÈ FRANSE */}
      <section className="border-t py-10">
        <div className="container max-w-3xl text-center text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <Store className="h-4 w-4" />
            Ou pi alèz an franse ?{' '}
            <Link className="underline" href="/">
              Gade vèsyon fransè a
            </Link>{' · '}
            <Link className="underline" href="/en">
              English
            </Link>
          </span>
          <p className="mt-3 flex items-center justify-center gap-2">
            <WifiOff className="h-4 w-4" /> Sit la lejè : li ouvri vit menm sou yon koneksyon fèb.
          </p>
        </div>
      </section>
    </main>
  );
}
