# Jobly — System zarządzania aplikacjami o pracę

Nowoczesna aplikacja webowa do śledzenia wysłanych CV, etapów rozmów kwalifikacyjnych oraz analityki rekrutacyjnej. Zbudowana na **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM** oraz **Clerk**.

## Najważniejsze funkcje

- **Szybkie zarządzanie aplikacjami** — dodawanie, edycja oraz dwuetapowe potwierdzenie usunięcia zgłoszeń.
- **Zmiana statusu jednym kliknięciem** — błyskawiczna aktualizacja etapu (*Oczekujące*, *Rozmowa*, *Oferta*, *Odrzucona*) prosto z karty lub wiersza tabeli.
- **Zaawansowane filtrowanie i sortowanie** — wyszukiwanie na żywo (po stanowisku, firmie i lokalizacji, bez rozróżniania wielkości liter), filtrowanie po statusie i trybie pracy oraz sortowanie.
- **Dwa tryby widoku + eksport CSV** — przełączanie pomiędzy widokiem kart a kompaktową tabelą oraz eksport przefiltrowanych danych do pliku CSV (z kodowaniem UTF-8 BOM dla polskich znaków w Excelu).
- **Analityka rekrutacji** — wskaźnik skuteczności CV, rozkład statusów i form współpracy oraz interaktywny wykres z ostatnich 6 miesięcy dostosowany do trybu jasnego i ciemnego.
- **Tryb demonstracyjny (fallback)** — po uruchomieniu bez skonfigurowanego `.env.local` aplikacja automatycznie działa w interaktywnym trybie demo z przykładowymi danymi.

## Stack technologiczny

- **Framework:** Next.js 16 (App Router, Server Actions) + React 19
- **Język i walidacja:** TypeScript 5 + Zod + React Hook Form
- **Style i UI:** Tailwind CSS v4 + Base UI / shadcn + Lucide Icons + next-themes
- **Stan asynchroniczny:** TanStack Query v5 (SSR Hydration)
- **Baza danych i Auth:** PostgreSQL + Prisma 6 + Clerk (`@clerk/nextjs` v7)
- **Wykresy:** Recharts 3

## Uruchomienie lokalne

1. Zainstaluj zależności:

```bash
npm install
```

2. Skopiuj plik `.env.example` do `.env.local` i uzupełnij dane połączenia z PostgreSQL oraz klucze Clerk (opcjonalne do samego podglądu UI w trybie demo):

```bash
cp .env.example .env.local
```

3. Wypchnij schemat bazy danych Prisma i (opcjonalnie) zasiej przykładowe dane:

```bash
npx prisma db push
CLERK_USER_ID="twoje_clerk_user_id" npm run seed
```

4. Uruchom serwer deweloperski:

```bash
npm run dev
```

## Przydatne skrypty

- `npm run dev` — serwer deweloperski
- `npm run build` — generowanie klienta Prisma i produkcyjny build Next.js
- `npm run typecheck` — weryfikacja typów TypeScript (`tsc --noEmit`)
- `npm run lint` — sprawdzenie kodu za pomocą ESLint 9
