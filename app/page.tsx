import Image from 'next/image';
import Logo from '../assets/logo.svg'; 
import LandingImg from '../assets/main.svg'; 
import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header z oryginalnym logo i autorską nazwą */}
      <header className='max-w-7xl mx-auto px-6 py-8 flex items-center gap-3'>
        <Image src={Logo} alt='Jobler Logo' className="h-10 w-auto" />
        <span className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Jobler</span>
      </header>

      <section className='max-w-7xl mx-auto px-6 h-[calc(100vh-120px)] grid lg:grid-cols-2 gap-12 lg:gap-8 items-center'>
        <div className="flex flex-col items-start gap-6">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Twój osobisty asystent rekrutacji
          </div>          
          <h1 className='text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight'>
            Przejmij kontrolę nad <span className='text-primary'>karierą</span>
          </h1>         
          <p className='text-lg text-muted-foreground max-w-lg leading-relaxed'>
            Przestań gubić się w arkuszach kalkulacyjnych. Śledź wysłane CV, monitoruj statusy rozmów kwalifikacyjnych i analizuj oferty pracy w jednym, przejrzystym dashboardzie.
          </p>        
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <Link 
              href='/add-job' 
              className={buttonVariants({ size: "lg", className: "rounded-full px-8 h-12 text-base" })}
            >
              Rozpocznij za darmo
            </Link>
            <Link 
              href='/jobs' 
              className={buttonVariants({ variant: "outline", size: "lg", className: "rounded-full px-8 h-12 text-base bg-transparent border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800" })}
            >
              Zobacz panel
            </Link>
          </div>
        </div>
        <div className="relative hidden lg:block p-8 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 transform hover:-translate-y-2 transition-transform duration-500">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent rounded-[2rem] pointer-events-none" />
          <Image 
            src={LandingImg} 
            alt='Panel zarządzania aplikacjami o pracę' 
            className='w-full h-auto drop-shadow-md relative z-10' 
            priority 
          />
        </div>
      </section>
    </main>
  );
}