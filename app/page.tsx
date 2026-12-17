import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Download,
  SlidersHorizontal,
} from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

const previewApplications = [
  {
    role: 'Frontend Developer (Next.js)',
    company: 'Cloud Solutions',
    location: 'Zdalnie',
    mode: 'Pełny etat',
    status: 'Oferta',
    statusTone:
      'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/25',
  },
  {
    role: 'Junior React Developer',
    company: 'Grupa Wydawnicza Semantika',
    location: 'Poznań',
    mode: 'Pełny etat',
    status: 'Rozmowa',
    statusTone:
      'bg-sky-500/12 text-sky-700 dark:text-sky-300 ring-1 ring-sky-500/25',
  },
  {
    role: 'Fullstack Engineer',
    company: 'Startup Hub',
    location: 'Warszawa / Hybrydowo',
    mode: 'B2B / Kontrakt',
    status: 'Oczekujące',
    statusTone:
      'bg-amber-500/12 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/25',
  },
];

const features = [
  {
    icon: BriefcaseBusiness,
    title: 'Porządek w wysłanych CV',
    description:
      'Zapisuj stanowisko, firmę, lokalizację, tryb współpracy oraz aktualny etap procesu w mniej niż 15 sekund.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Błyskawiczne filtry i zmiana etapu',
    description:
      'Filtruj zgłoszenia po statusie i trybie pracy, przełączaj między kartami a tabelą i zmieniaj status jednym kliknięciem.',
  },
  {
    icon: BarChart3,
    title: 'Analityka i eksport CSV',
    description:
      'Śledź miesięczną dynamikę aplikacji, wskaźnik zaproszeń na rozmowy oraz eksportuj pełną historię do arkusza CSV.',
  },
];

export default function Home() {
  return (
    <div className='min-h-screen flex flex-col bg-background text-foreground'>
      <header className='border-b border-border/70 bg-background/85 backdrop-blur-md sticky top-0 z-30'>
        <div className='max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-4'>
          <BrandLogo href='/' />
          <div className='flex items-center gap-3'>
            <ThemeToggle />
            <Link
              id='landing-nav-dashboard'
              href='/jobs'
              className={cn(
                buttonVariants({ variant: 'outline', size: 'lg' }),
                'hidden sm:inline-flex px-4'
              )}
            >
              Otwórz panel
            </Link>
            <Link
              id='landing-nav-add'
              href='/add-job'
              className={cn(
                buttonVariants({ variant: 'default', size: 'lg' }),
                'px-4'
              )}
            >
              Rozpocznij
            </Link>
          </div>
        </div>
      </header>

      <main className='flex-1'>
        <section className='max-w-7xl mx-auto px-6 pt-14 pb-20 lg:pt-22 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center'>
          <div className='lg:col-span-6 flex flex-col items-start gap-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.18em] text-primary'>
              System zarządzania rekrutacją
            </p>

            <h1 className='text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-balance'>
              Pełna kontrola nad każdą wysłaną aplikacją o pracę.
            </h1>

            <p className='text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed'>
              Zastąp rozproszone arkusze i notatki przejrzystym panelem.
              Monitoruj etapy rozmów kwalifikacyjnych, analizuj skuteczność CV i
              trzymaj całą historię rekrutacji w jednym miejscu.
            </p>

            <div className='flex flex-col sm:flex-row gap-3.5 pt-2 w-full sm:w-auto'>
              <Link
                id='landing-cta-start'
                href='/jobs'
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-12 px-7 text-base font-semibold gap-2 shadow-sm'
                )}
              >
                Przejdź do aplikacji
                <ArrowRight className='size-4' />
              </Link>
              <Link
                id='landing-cta-add-job'
                href='/add-job'
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-12 px-7 text-base font-medium'
                )}
              >
                Dodaj pierwsze CV
              </Link>
            </div>

            <dl className='grid grid-cols-3 gap-6 pt-6 border-t border-border w-full max-w-lg'>
              <div>
                <dt className='text-xs text-muted-foreground'>Zmiana etapu</dt>
                <dd className='text-xl font-bold tracking-tight mt-0.5'>
                  1 kliknięcie
                </dd>
              </div>
              <div>
                <dt className='text-xs text-muted-foreground'>Widoki pracy</dt>
                <dd className='text-xl font-bold tracking-tight mt-0.5'>
                  Karty i tabela
                </dd>
              </div>
              <div>
                <dt className='text-xs text-muted-foreground'>Kopia danych</dt>
                <dd className='text-xl font-bold tracking-tight mt-0.5 flex items-center gap-1.5'>
                  <Download className='size-4 text-primary' />
                  CSV
                </dd>
              </div>
            </dl>
          </div>

          <div className='lg:col-span-6'>
            <div className='rounded-2xl bg-card text-card-foreground border border-border shadow-xl shadow-foreground/5 overflow-hidden'>
              <div className='px-6 py-4 border-b border-border bg-muted/40 flex items-center justify-between gap-4'>
                <div className='flex items-center gap-2'>
                  <span className='size-2.5 rounded-full bg-border' />
                  <span className='size-2.5 rounded-full bg-border' />
                  <span className='size-2.5 rounded-full bg-border' />
                  <span className='ml-2 text-xs font-medium text-muted-foreground'>
                    Podgląd lejka rekrutacyjnego
                  </span>
                </div>
                <span className='text-xs font-semibold text-primary'>
                  Skuteczność rozmów: 37%
                </span>
              </div>

              <div className='p-6 space-y-5'>
                <div className='grid grid-cols-3 gap-3'>
                  <div className='rounded-xl bg-muted/60 p-3.5'>
                    <div className='flex items-center justify-between text-xs text-muted-foreground'>
                      <span>Wysłane</span>
                      <BriefcaseBusiness className='size-3.5 text-primary' />
                    </div>
                    <p className='text-2xl font-bold mt-1'>30</p>
                  </div>
                  <div className='rounded-xl bg-muted/60 p-3.5'>
                    <div className='flex items-center justify-between text-xs text-muted-foreground'>
                      <span>Rozmowy</span>
                      <Clock className='size-3.5 text-sky-500' />
                    </div>
                    <p className='text-2xl font-bold mt-1'>9</p>
                  </div>
                  <div className='rounded-xl bg-muted/60 p-3.5'>
                    <div className='flex items-center justify-between text-xs text-muted-foreground'>
                      <span>Oferty</span>
                      <CheckCircle2 className='size-3.5 text-emerald-500' />
                    </div>
                    <p className='text-2xl font-bold mt-1'>2</p>
                  </div>
                </div>

                <div className='space-y-2.5'>
                  {previewApplications.map((item) => (
                    <div
                      key={`${item.company}-${item.role}`}
                      className='flex items-center justify-between gap-4 rounded-xl border border-border/80 bg-background/70 px-4 py-3.5 transition-colors hover:bg-muted/40'
                    >
                      <div className='min-w-0'>
                        <p className='font-semibold text-sm truncate'>
                          {item.role}
                        </p>
                        <p className='text-xs text-muted-foreground truncate mt-0.5'>
                          {item.company} · {item.location} · {item.mode}
                        </p>
                      </div>
                      <span
                        className={cn(
                          'shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold',
                          item.statusTone
                        )}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='border-t border-border bg-card/60 py-18'>
          <div className='max-w-7xl mx-auto px-6'>
            <div className='max-w-2xl mb-12'>
              <h2 className='text-2xl sm:text-3xl font-bold tracking-tight'>
                Zaprojektowany dla szukających pracy bez zbędnych rozpraszaczy
              </h2>
              <p className='text-muted-foreground mt-2 text-base'>
                Wszystkie najważniejsze narzędzia pod ręką — od szybkiego dodania
                ogłoszenia po przejrzyste podsumowanie ostatnich 6 miesięcy.
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-6'>
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className='rounded-2xl border border-border bg-card p-6 shadow-xs transition-shadow hover:shadow-md'
                  >
                    <div className='flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4'>
                      <Icon className='size-5' />
                    </div>
                    <h3 className='text-lg font-semibold tracking-tight'>
                      {feature.title}
                    </h3>
                    <p className='text-sm text-muted-foreground leading-relaxed mt-2'>
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className='border-t border-border py-6'>
        <div className='max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground'>
          <span>© {new Date().getFullYear()} Jobly. Wszelkie prawa zastrzeżone.</span>
          <span>Zbudowano na Next.js, Prisma, Clerk i Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}