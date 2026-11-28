'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Role } from '@kaida/contracts';
import { useAuth } from '@/lib/auth';
import { useI18n, type Lang } from '@/lib/i18n';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Меню разделов: что видит каждая роль. Гостю и жителю — публичные разделы. */
const NAV: { key: string; href: string; icon: string; roles: Role[] | 'all' }[] = [
  { key: 'scan', href: '/scan/', icon: '📷', roles: 'all' },
  { key: 'map', href: '/map/', icon: '🗺️', roles: 'all' },
  { key: 'workshop', href: '/workshop/', icon: '🏭', roles: 'all' },
  { key: 'bonuses', href: '/bonuses/', icon: '★', roles: ['resident'] },
  { key: 'market', href: '/market/', icon: '♻', roles: 'all' },
  { key: 'driver', href: '/driver/', icon: '🚛', roles: ['driver'] },
  { key: 'operator', href: '/operator/', icon: '⚖️', roles: ['operator'] },
  { key: 'dashboard', href: '/dashboard/', icon: '📊', roles: ['akimat'] },
  { key: 'admin', href: '/admin/', icon: '⚙️', roles: ['admin'] },
];

/** Главная роль для подписи в шапке: самая «служебная» из ролей пользователя. */
const ROLE_ORDER: Role[] = ['admin', 'akimat', 'operator', 'driver', 'partner', 'seller', 'resident'];

export function Logo({ withName = true }: { withName?: boolean }) {
  const { t } = useI18n();
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold text-brand">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/icon.svg`} alt="" className="h-7 w-7 rounded-lg" />
      {withName && t('app.name')}
    </Link>
  );
}

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const { me, session, signOut, hasRole } = useAuth();
  const path = usePathname() ?? '';
  const items = NAV.filter((n) => n.roles === 'all' || n.roles.some((r) => hasRole(r)));
  const role = ROLE_ORDER.find((r) => me?.roles?.includes(r));
  return (
    <header className="no-print sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2.5">
        <Logo />
        <span className="hidden truncate text-sm text-slate-500 lg:inline">{t('app.tagline')}</span>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <select aria-label={t('app.language')} className="h-9 w-[4.5rem] shrink-0 rounded-lg border border-slate-300 bg-white px-2 text-sm dark:border-slate-700 dark:bg-slate-900" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            <option value="ru">RU</option>
            <option value="kk">ҚАЗ</option>
          </select>
          {session ? (
            <>
              {role && <span className="hidden whitespace-nowrap rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand sm:inline">{t('roles.' + role)}</span>}
              <button className="btn-ghost whitespace-nowrap py-1.5" onClick={signOut}>{t('app.logout')}</button>
            </>
          ) : (
            <Link href="/login/" className="btn-primary whitespace-nowrap py-1.5">{t('app.login')}</Link>
          )}
        </div>
      </div>
      <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-3 pb-2 text-sm [scrollbar-width:none]">
        {items.map((n) => {
          const active = path.replace(base, '').startsWith(n.href);
          return (
            <Link key={n.key} href={n.href}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 font-medium ${active ? 'bg-brand/10 text-brand' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
              <span aria-hidden>{n.icon}</span>{t('nav.' + n.key)}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
