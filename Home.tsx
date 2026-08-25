import { useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  Clock3,
  Facebook,
  Heart,
  Home as HomeIcon,
  Mail,
  MapPin,
  Menu,
  Smartphone,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const images = {
  logo: "/manus-storage/logo_bd6cbd3e.jpg",
  hero: "/manus-storage/hero_background_772b1f5f.jpg",
  urpin: "/manus-storage/urpin_mountain_b8851b2a.jpg",
  app: "/manus-storage/mobile_app_promo_5fd44b46.jpg",
  activity1: "/manus-storage/activity_1_9f0e3eb2.jpg",
  activity2: "/manus-storage/activity_2_ee98fa4d.jpg",
  activity3: "/manus-storage/activity_3_9ca3b719.jpg",
  activity4: "/manus-storage/activity_4_eb169e87.jpg",
  activity5: "/manus-storage/activity_5_ec3a4ed3.jpg",
  activity6: "/manus-storage/activity6_96a67c84.jpg",
  city: "/manus-storage/banska_bystrica_713a27c3.jpg",
};

const services = [
  { title: "Šaháda", description: "Pomoc a podpora pri prijatí islamu", icon: Heart },
  { title: "Piatkové modlitby", description: "Džuma celoročne o 13:00", icon: Calendar },
  { title: "Prednášky", description: "Vzdelávanie komunity", icon: BookOpen },
  { title: "Pohrebné služby", description: "Kompletné pohrebné služby", icon: HomeIcon },
  { title: "Íd modlitby", description: "Slávnostné modlitby", icon: Calendar },
  { title: "Iftar", description: "Spoločné večere počas Ramadánu", icon: Clock3 },
];

const gallery = [
  { src: images.activity1, alt: "Komunitné stretnutie", label: "Komunitné stretnutie" },
  { src: images.activity2, alt: "Piatkové modlitby", label: "Piatkové modlitby" },
  { src: images.activity3, alt: "Priestory an-Núr", label: "Priestory an-Núr" },
  { src: images.activity5, alt: "Prednášky a vzdelávanie", label: "Prednášky a vzdelávanie" },
  { src: images.city, alt: "Banská Bystrica", label: "Naše mesto" },
  { src: images.activity6, alt: "Prednáška v priestoroch an-Núr", label: "Prednáška v priestoroch an-Núr" },
];

const goals = [
  "Zaznamenávať kultúrne špecifiká slovenských moslimov.",
  "Reflektovať ich duševné a duchovné potreby.",
  "Prevádzkovať priestory, kde sa môžu pravidelne a slobodne schádzať.",
  "Vytvárať pre nich bezpečné prostredie a napomáhať preklenutiu pocitu spoločenskej ostrakizácie a odcudzenia.",
  "Organizovať spoločné voľnočasové aktivity.",
  "Podporovať stretávanie sa a pozitívnu kultúrnu výmenu s nositeľmi iných kultúr, pestovať dobré vzťahy medzi komunitami a prispievať tak k vytváraniu súdržnejšej spoločnosti.",
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-10 text-center text-3xl font-bold tracking-tight text-emerald-900 md:text-4xl">{children}</h2>;
}

function GalleryCard({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="group relative overflow-hidden rounded-2xl bg-emerald-950 shadow-[0_16px_36px_rgba(6,78,59,0.14)]">
      <img src={src} alt={alt} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-80" />
      <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-lg font-semibold text-white">{label}</figcaption>
    </figure>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const copyIban = async () => {
    await navigator.clipboard?.writeText("SK3209000000005208505801");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50 text-slate-800">
      <header className="sticky top-0 z-50 border-b border-emerald-100/80 bg-white/95 shadow-[0_8px_24px_rgba(6,78,59,0.08)] backdrop-blur">
        <div className="container">
          <div className="flex min-h-20 items-center justify-between gap-6 py-3">
            <a href="#top" className="flex items-center gap-3" aria-label="Sakaliba – domov">
              <img src={images.logo} alt="Logo Sakaliba" className="h-14 w-14 rounded-full object-cover shadow-md ring-2 ring-emerald-100" />
              <span>
                <span className="block text-2xl font-bold leading-none text-emerald-950">Sakaliba</span>
                <span className="mt-1 block text-xs font-medium tracking-wide text-emerald-700">Sakalibský kultúrny spolok</span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Hlavná navigácia">
              {[
                ["#misia", "Naša misia"],
                ["#sluzby", "Služby"],
                ["#o-nas", "O nás"],
                ["#kontakt", "Kontakt"],
              ].map(([href, label]) => (
                <a key={href} href={href} className="rounded-full px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 hover:text-emerald-950">
                  {label}
                </a>
              ))}
              <a href="#prispej" className="ml-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 hover:shadow-md">
                Prispej nám
              </a>
            </nav>

            <button type="button" className="rounded-xl p-2 text-emerald-800 transition hover:bg-emerald-50 lg:hidden" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Zavrieť menu" : "Otvoriť menu"}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <nav className="border-t border-emerald-100 py-4 lg:hidden" aria-label="Mobilná navigácia">
              <div className="flex flex-col gap-1">
                {[
                  ["#misia", "Naša misia"],
                  ["#sluzby", "Služby"],
                  ["#o-nas", "O nás"],
                  ["#kontakt", "Kontakt"],
                  ["#prispej", "Prispej nám"],
                ].map(([href, label]) => (
                  <a key={href} href={href} onClick={closeMenu} className="rounded-xl px-4 py-3 font-semibold text-emerald-800 hover:bg-emerald-50">
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-emerald-950" style={{ backgroundImage: `url(${images.hero})`, backgroundSize: "cover", backgroundPosition: "center" }}>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/75 via-emerald-950/35 to-slate-950/15" />
          <div className="container flex min-h-[32rem] items-center py-20 md:min-h-[38rem]">
            <div className="max-w-2xl text-white">
              <p className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-emerald-50 backdrop-blur">Banská Bystrica • Slovensko</p>
              <h1 className="text-5xl font-bold tracking-tight md:text-7xl">Sakaliba</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-50 md:text-2xl">Kultúrny spolok pre slovenskú moslimskú komunitu v Banskej Bystrici.</p>
              <a href="#misia" className="mt-9 inline-block rounded-full bg-emerald-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-emerald-500 hover:shadow-xl">Zistiť viac</a>
            </div>
          </div>
        </section>

        <section id="misia" className="bg-white py-20 md:py-24">
          <div className="container">
            <SectionHeading>Naša misia</SectionHeading>
            <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
              <div>
                <p className="text-lg leading-relaxed text-slate-600">Sakalibský kultúrny spolok je združenie orientované na prácu so slovenskými muslimami a ľuďmi, ktorých zaujal islam. V Banskej Bystrici prevádzkujeme viacúčelové priestory an-Núr, ktoré slúžia na napĺňanie duchovných ako aj spoločenských potrieb komunity.</p>
                <div className="mt-8 flex items-center gap-3 font-semibold text-emerald-800"><Users className="h-8 w-8 text-emerald-600" /><span>Komunita • Vzdelávanie • Duchovnosť</span></div>
              </div>
              <img src={images.urpin} alt="Urpín a lesy pri Banskej Bystrici" className="h-72 w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(6,78,59,0.16)]" />
            </div>
          </div>
        </section>

        <section className="bg-emerald-50 py-20 md:py-24">
          <div className="container">
            <SectionHeading>Naše aktivity</SectionHeading>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => <GalleryCard key={item.src} {...item} />)}
            </div>
          </div>
        </section>

        <section id="sluzby" className="bg-white py-20 md:py-24">
          <div className="container">
            <SectionHeading>Naše služby</SectionHeading>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map(({ title, description, icon: Icon }) => (
                <Card key={title} className="border-emerald-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-emerald-900"><Icon className="h-5 w-5 text-emerald-600" />{title}</CardTitle>
                  </CardHeader>
                  <CardContent><p className="text-slate-600">{description}</p></CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-emerald-50 py-20 md:py-24">
          <div className="container">
            <SectionHeading>Kde nás nájdete</SectionHeading>
            <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(6,78,59,0.14)]">
              <iframe src="https://www.google.com/maps?q=Skuteckého%2030,%20974%2001%20Banská%20Bystrica,%20Slovakia&output=embed" width="100%" height="420" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Mapa Sakaliba – Skuteckého 30, Banská Bystrica" />
            </div>
          </div>
        </section>

        <section id="prispej" className="bg-white py-20 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <SectionHeading>Prispej nám</SectionHeading>
              <Card className="border-emerald-100 p-5 shadow-lg md:p-8">
                <CardHeader><CardTitle className="text-2xl text-emerald-800">Podporte našu činnosť</CardTitle><CardDescription>Vaše príspevky pomáhajú udržiavať a rozvíjať naše služby pre komunitu.</CardDescription></CardHeader>
                <CardContent>
                  <div className="rounded-2xl bg-emerald-50 p-5"><p className="text-sm font-medium text-slate-500">IBAN</p><p className="mt-2 break-all font-mono text-lg font-bold text-emerald-900 md:text-xl">SK3209000000005208505801</p></div>
                  <Button type="button" onClick={copyIban} className="mt-6 w-full bg-emerald-700 text-white hover:bg-emerald-800">{copied ? <><Check className="mr-2 h-4 w-4" />IBAN skopírovaný</> : "Skopírovať IBAN"}</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="bg-emerald-50 py-20 md:py-24">
          <div className="container">
            <SectionHeading>Naša mobilná aplikácia</SectionHeading>
            <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
              <img src={images.app} alt="Sakaliba Android aplikácia" className="max-h-[38rem] w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(6,78,59,0.16)]" />
              <div>
                <h3 className="text-2xl font-bold text-emerald-900">Stiahnite si našu aplikáciu</h3>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">Dávame do pozornosti našu novovytvorenú aplikáciu pre zariadenia Android s množstvom užitočných funkcií a poprvýkrát aj s AUDIO PREKLADOM KORÁNU (aj!) V SLOVENČINE!</p>
                <a href="https://play.google.com/store/apps/details?id=sk.sakaliba.app2&hl=en" target="_blank" rel="noreferrer" className="mt-7 inline-flex"><Button className="bg-emerald-700 text-white hover:bg-emerald-800"><Smartphone className="mr-2 h-5 w-5" />Stiahnuť z Google Play</Button></a>
              </div>
            </div>
          </div>
        </section>

        <section id="o-nas" className="bg-white py-20 md:py-24">
          <div className="container">
            <SectionHeading>O nás</SectionHeading>
            <div className="mx-auto grid max-w-5xl items-start gap-12 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6 text-base leading-relaxed text-slate-600">
                <p>Sakalibský kultúrny spolok je občianske združenie, ktoré je schválené a registrované ministerstvom vnútra Slovenskej republiky od 20.9.2023 pod identifikačným číslom organizácie (IČO): 55 681 913. Názov združenia odkazuje na našu slovenskú a zároveň islamskú identitu, spojenú do jedného organického celku.</p>
                <p>Zameriavame sa na podporu zdravého osobnostného, duchovného a spoločenského rozvoja svojich členov v kontexte slovenskej spoločnosti. V záujme prevencie proti radikalizácii povzbudzujeme k vytváraniu kladného vzťahu k našej krajine prostredníctvom prehĺbovania povedomia o jej pozitívnych stránkach a budovaním zdravej moslimskej identity zakoreňenej v miestnom prostredí. Vychádzame z hodnôt, ktoré sú všeobecne zdieľané medzi ľuďmi dobrej vôle ako sú spravodlivosť, čestnosť, zodpovednosť, úcta k rodičom, starším a prírode, či úsilie o pokojné a rešpektujúce spolužitie.</p>
                <p>Zdôrazňujeme dôstojnosť každého človeka, rešpekt k odlišnostiam a mierové riešenie konfliktov. Chceme prispievať k pozitívnemu obrazu islamu na Slovensku cez príkladné konanie, otvorený dialóg a angažovanosť v prospech spoločného dobra. Sme presvedčení, že hodnoty ako spravodlivosť, úprimnosť, rešpekt a pomoc druhým sú spoločným základom na ktorom možno stavať dôveru a súžitie.</p>
                <p>Odmietame prejavy ako politicky tak aj nábožensky motivovaného extrémizmu ako niečoho čo do civilizovanej spoločnosti nepatrí.</p>
                <div>
                  <h3 className="mb-4 text-xl font-bold text-emerald-900">Základnými cieľmi združenia sú:</h3>
                  <ol className="space-y-3">
                    {goals.map((goal, index) => <li key={goal} className="flex items-start gap-3"><span className="font-bold text-emerald-700">{String.fromCharCode(97 + index)})</span><span>{goal}</span></li>)}
                  </ol>
                </div>
              </div>
              <img src={images.activity4} alt="Vonkajšie aktivity Sakalibského kultúrneho spolku" className="sticky top-28 h-[28rem] w-full rounded-2xl object-cover shadow-[0_18px_40px_rgba(6,78,59,0.16)]" />
            </div>
          </div>
        </section>

        <section id="kontakt" className="bg-emerald-50 py-20 md:py-24">
          <div className="container">
            <SectionHeading>Kontakt</SectionHeading>
            <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
              <Card className="border-emerald-100 text-center shadow-sm"><CardHeader><CardTitle className="flex items-center justify-center gap-2 text-emerald-900"><MapPin className="h-5 w-5 text-emerald-600" />Adresa</CardTitle></CardHeader><CardContent><p className="text-sm leading-6 text-slate-600">Skuteckého 30<br />974 01 Banská Bystrica<br />Slovenská republika</p></CardContent></Card>
              <Card className="border-emerald-100 text-center shadow-sm"><CardHeader><CardTitle className="flex items-center justify-center gap-2 text-emerald-900"><Mail className="h-5 w-5 text-emerald-600" />Email</CardTitle></CardHeader><CardContent><a href="mailto:kontakt@sakaliba.sk" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">kontakt@sakaliba.sk</a></CardContent></Card>
              <Card className="border-emerald-100 text-center shadow-sm"><CardHeader><CardTitle className="flex items-center justify-center gap-2 text-emerald-900"><Facebook className="h-5 w-5 text-emerald-600" />Sociálne siete</CardTitle></CardHeader><CardContent><a href="https://www.facebook.com/tauhid.slovensko" target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald-700 hover:text-emerald-900">Facebook stránka</a></CardContent></Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-emerald-950 py-8 text-white">
        <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3"><img src={images.logo} alt="Logo Sakaliba" className="h-9 w-9 rounded-full object-cover" /><span className="font-semibold">Sakalibský kultúrny spolok</span></div>
          <div className="text-center text-sm text-emerald-200 md:text-right"><p>© 2025 Sakaliba. Všetky práva vyhradené.</p><p>Skuteckého 30, Banská Bystrica</p></div>
        </div>
      </footer>
    </div>
  );
}

// Design note: the original Sakaliba green identity, city-and-forest photography, and section order are preserved; this file only restores the requested content structure.

export { images };
      
