import { BarChart3, BriefcaseBusiness, PlusCircle } from 'lucide-react';

export type NavLink = {
  href: string;
  label: string;
  description: string;
  icon: React.ReactNode;
};

const links: NavLink[] = [
  {
    href: '/jobs',
    label: 'Aplikacje',
    description: 'Lista i filtrowanie wysłanych CV',
    icon: <BriefcaseBusiness className='size-4' />,
  },
  {
    href: '/add-job',
    label: 'Dodaj aplikację',
    description: 'Zapisz nowe zgłoszenie o pracę',
    icon: <PlusCircle className='size-4' />,
  },
  {
    href: '/stats',
    label: 'Statystyki',
    description: 'Analityka i postępy rekrutacji',
    icon: <BarChart3 className='size-4' />,
  },
];

export default links;