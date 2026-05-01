'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './Button';
import { routes } from '@/shared/constants/routes';
import { cn } from '@/shared/utils/cn';

function ChevronDown({ className, open }: { className?: string; open?: boolean }) {
  return (
    <svg
      aria-hidden
      className={cn('h-4 w-4 shrink-0 transition-transform duration-200 ease-out', open && 'rotate-180', className)}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleDropdownToggle = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const clientHubItems = [{ label: 'Login', href: routes.login }];

  const workWithUsItems = [
    { label: 'Work With Us', href: routes.workWithUs },
    { label: 'FAQ', href: routes.faq },
  ];

  const aboutUsItems = [
    { label: 'About Us', href: routes.aboutUs },
    { label: 'Policies', href: routes.policies },
    { label: 'Contact Us', href: routes.contactUs },
  ];

  const getStartedButtonClass =
    'h-9 min-h-9 shrink-0 whitespace-nowrap rounded-lg bg-primary px-3.5 text-sm font-bold text-primary-foreground shadow-sm transition-[opacity,transform] hover:opacity-90 active:scale-[0.98] sm:h-10 sm:px-4';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-[3.75rem] items-center justify-between gap-2 sm:gap-4 lg:h-16">
          <Link
            href={routes.home}
            className="flex min-w-0 max-w-[min(100%,14rem)] items-center gap-2.5 sm:max-w-none sm:gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-bold leading-none text-primary-foreground shadow-sm sm:h-11 sm:w-11 sm:text-lg">
              CC
            </div>
            <span className="truncate text-base font-bold tracking-tight text-foreground sm:text-lg lg:text-xl">
              CompassionCare
            </span>
          </Link>

          <nav
            className="hidden min-h-0 min-w-0 flex-1 items-center justify-center gap-0.5 px-2 lg:flex xl:gap-1 xl:px-4"
            aria-label="Main"
          >
            <div
              className="relative shrink-0"
              onMouseEnter={() => setActiveDropdown('clientHub')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className={cn(
                  'inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-accent/80 hover:text-accent-foreground',
                  pathname.startsWith('/client-hub') && 'text-primary'
                )}
                onClick={() => handleDropdownToggle('clientHub')}
                aria-expanded={activeDropdown === 'clientHub'}
                aria-haspopup="true"
              >
                Client Hub
                <ChevronDown open={activeDropdown === 'clientHub'} />
              </button>
              {activeDropdown === 'clientHub' && (
                <div
                  className="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-border bg-popover py-1 shadow-lg"
                  role="menu"
                >
                  {clientHubItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm font-semibold text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      role="menuitem"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative shrink-0"
              onMouseEnter={() => setActiveDropdown('workWithUs')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className={cn(
                  'inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-accent/80 hover:text-accent-foreground',
                  pathname.startsWith('/work-with-us') && 'text-primary'
                )}
                onClick={() => handleDropdownToggle('workWithUs')}
                aria-expanded={activeDropdown === 'workWithUs'}
                aria-haspopup="true"
              >
                Work With Us
                <ChevronDown open={activeDropdown === 'workWithUs'} />
              </button>
              {activeDropdown === 'workWithUs' && (
                <div className="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-border bg-popover py-1 shadow-lg">
                  {workWithUsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm font-semibold text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative shrink-0"
              onMouseEnter={() => setActiveDropdown('aboutUs')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                className={cn(
                  'inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-accent/80 hover:text-accent-foreground',
                  (pathname.startsWith('/about-us') ||
                    pathname.startsWith('/policies') ||
                    pathname.startsWith('/contact-us')) &&
                    'text-primary'
                )}
                onClick={() => handleDropdownToggle('aboutUs')}
                aria-expanded={activeDropdown === 'aboutUs'}
                aria-haspopup="true"
              >
                About Us
                <ChevronDown open={activeDropdown === 'aboutUs'} />
              </button>
              {activeDropdown === 'aboutUs' && (
                <div className="absolute left-0 top-full z-50 mt-1 w-52 rounded-lg border border-border bg-popover py-1 shadow-lg">
                  {aboutUsItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2.5 text-sm font-semibold text-popover-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent/80 hover:text-accent-foreground lg:hidden"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            <Link href={routes.workWithUs} className="lg:hidden" onClick={() => setMobileMenuOpen(false)}>
              <span className={cn('inline-flex items-center justify-center', getStartedButtonClass)}>Get Started</span>
            </Link>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href={routes.login}
                className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-accent/80 hover:text-accent-foreground"
              >
                Log In
              </Link>
              <Link href={routes.workWithUs}>
                <Button variant="primary" size="sm" className="font-bold shadow-sm">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div
          id="mobile-nav-panel"
          className={cn(
            'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out lg:hidden',
            mobileMenuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
          )}
        >
          <div className="min-h-0">
            <nav
              className={cn(
                'border-t border-border bg-background pb-4 pt-2',
                !mobileMenuOpen && 'pointer-events-none'
              )}
              aria-hidden={!mobileMenuOpen}
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col">
                <div className="border-b border-border/80">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-1 py-3 text-left text-base font-bold text-foreground"
                    onClick={() => setMobileSection((s) => (s === 'clientHub' ? null : 'clientHub'))}
                    aria-expanded={mobileSection === 'clientHub'}
                  >
                    Client Hub
                    <ChevronDown open={mobileSection === 'clientHub'} />
                  </button>
                  <div
                    className={cn(
                      'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out',
                      mobileSection === 'clientHub' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="min-h-0">
                      <div className="space-y-0.5 pb-3 pl-1">
                        {clientHubItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block rounded-lg px-3 py-2.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-b border-border/80">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-1 py-3 text-left text-base font-bold text-foreground"
                    onClick={() => setMobileSection((s) => (s === 'workWithUs' ? null : 'workWithUs'))}
                    aria-expanded={mobileSection === 'workWithUs'}
                  >
                    Work With Us
                    <ChevronDown open={mobileSection === 'workWithUs'} />
                  </button>
                  <div
                    className={cn(
                      'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out',
                      mobileSection === 'workWithUs' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="min-h-0">
                      <div className="space-y-0.5 pb-3 pl-1">
                        {workWithUsItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block rounded-lg px-3 py-2.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-b border-border/80">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-1 py-3 text-left text-base font-bold text-foreground"
                    onClick={() => setMobileSection((s) => (s === 'aboutUs' ? null : 'aboutUs'))}
                    aria-expanded={mobileSection === 'aboutUs'}
                  >
                    About Us
                    <ChevronDown open={mobileSection === 'aboutUs'} />
                  </button>
                  <div
                    className={cn(
                      'grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out',
                      mobileSection === 'aboutUs' ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="min-h-0">
                      <div className="space-y-0.5 pb-3 pl-1">
                        {aboutUsItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block rounded-lg px-3 py-2.5 text-sm font-bold text-muted-foreground transition-colors hover:bg-accent/60 hover:text-foreground"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Link href={routes.login} className="block w-full" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="md" className="h-11 w-full font-bold">
                      Log In
                    </Button>
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
