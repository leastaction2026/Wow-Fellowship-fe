import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Globe,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { Badge } from '../components/ui/Badge';
import { useAuth } from '../hooks/useAuth';

export function AdminLayout() {
  const { admin, isSuperAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileNavOpen]);

  const navItems = [
    { label: 'Overview', to: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Enquiries', to: '/admin/enquiries', icon: Mail },
    ...(isSuperAdmin
      ? [{ label: 'Contact Info', to: '/admin/contact-info', icon: Globe }]
      : []),
    { label: 'Settings', to: '/admin/settings', icon: Settings },
  ];

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  function renderNavLinks(onNavigate) {
    return (
      <nav aria-label="Admin Navigation" className="flex-1 space-y-1 p-3 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-black text-brand-white'
                  : 'text-brand-charcoal hover:bg-brand-light hover:text-brand-black'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <div className="min-h-screen flex bg-brand-light text-brand-black">
      {/* Fixed Desktop Sidebar (fits viewport height without scrolling) */}
      <aside className="hidden w-64 shrink-0 border-r border-brand-border bg-brand-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="border-b border-brand-border px-5 py-3">
          <Link to="/admin" className="block focus:outline-none">
            <BrandLogo sizeClass="h-28" className="-my-3 -ml-4" />
          </Link>
          <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-charcoal">
            Admin Console
          </p>
        </div>

        {renderNavLinks()}

        <div className="border-t border-brand-border p-3.5">
          <div className="mb-2.5">
            <p className="truncate text-sm font-semibold text-brand-black">{admin?.name}</p>
            <p className="truncate text-xs text-brand-charcoal">{admin?.email}</p>
            <div className="mt-1.5">
              <Badge value={admin?.role} />
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 border border-brand-border bg-brand-white px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-black hover:border-brand-black hover:bg-brand-light transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Slide-Out Sidebar */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-brand-black/50"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-brand-black bg-brand-white">
            <div className="flex items-center justify-between border-b border-brand-border px-5 py-3">
              <BrandLogo sizeClass="h-24" className="-my-3 -ml-3" />
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close navigation menu"
                className="p-1 text-brand-charcoal hover:text-brand-black"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {renderNavLinks(() => setMobileNavOpen(false))}

            <div className="border-t border-brand-border p-4">
              <p className="truncate text-sm font-semibold text-brand-black">{admin?.name}</p>
              <p className="truncate text-xs text-brand-charcoal mb-3">{admin?.email}</p>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 border border-brand-black bg-brand-black px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-brand-border bg-brand-white px-3.5 py-2.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="shrink-0 border border-brand-border p-2 text-brand-black hover:border-brand-black lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="truncate text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-black">
              THE WoW FELLOWSHIP — Administration
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap border border-brand-border px-3 py-1.5 text-xs font-medium text-brand-charcoal hover:border-brand-black hover:text-brand-black transition-colors"
            >
              View Site
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
