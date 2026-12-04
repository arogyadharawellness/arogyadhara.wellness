import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Breadcrumbs({ items = [] }) {
  const { t } = useLanguage();

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#525E56] sm:text-sm">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-[#2D6A4F] transition-colors hover:text-[#1B4332]"
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.homeBreadcrumb}</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#B59449]" aria-hidden="true" />
              {isLast || !item.to ? (
                <span className="text-[#1B4332] font-semibold" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className="text-[#2D6A4F] transition-colors hover:text-[#1B4332]"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
