import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Heart } from 'lucide-react';
import { useState } from 'react';
import LoginButton from '../auth/LoginButton';
import { useGetSiteSettings } from '../../hooks/useQueries';
import AdSlot from '../ads/AdSlot';

export default function SiteLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { data: settings } = useGetSiteSettings();

  const categories = [
    { name: 'Nursing', slug: 'nursing' },
    { name: 'Medical Facts', slug: 'medical-facts' },
    { name: 'Medical Experience', slug: 'medical-experience' },
    { name: 'Medical Business', slug: 'medical-business' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header Ad */}
      <AdSlot placement="header" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/assets/generated/logo-nursemed.dim_512x512.png"
                alt="NurseMed Insights"
                className="h-10 w-10"
              />
              <span className="text-xl font-semibold text-primary">
                {settings?.siteTitle || 'NurseMed Insights'}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to="/category/$slug"
                  params={{ slug: cat.slug }}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
              <Link
                to="/affiliate-resources"
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                Resources
              </Link>
              <LoginButton />
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    to="/category/$slug"
                    params={{ slug: cat.slug }}
                    className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
                <Link
                  to="/affiliate-resources"
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Resources
                </Link>
                <div className="pt-2">
                  <LoginButton />
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer Ad */}
      <AdSlot placement="footer" />

      {/* Footer */}
      <footer className="bg-muted/30 border-t mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <h3 className="font-semibold mb-3 text-sm">About</h3>
              <p className="text-sm text-muted-foreground">
                Professional medical and nursing insights for healthcare professionals and enthusiasts.
              </p>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold mb-3 text-sm">Categories</h3>
              <ul className="space-y-2">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      to="/category/$slug"
                      params={{ slug: cat.slug }}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Monetization */}
            <div>
              <h3 className="font-semibold mb-3 text-sm">Support Us</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/affiliate-resources"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Affiliate Resources
                  </Link>
                </li>
                <li>
                  <Link
                    to="/sponsorship"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Sponsorship
                  </Link>
                </li>
                <li>
                  <Link
                    to="/donations"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Donations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold mb-3 text-sm">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/about"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link
                    to="/medical-disclaimer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Medical Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} {settings?.siteTitle || 'NurseMed Insights'}. All rights reserved.
            </p>
            <p className="mt-2 flex items-center justify-center gap-1">
              Built with <Heart size={14} className="text-red-500 fill-red-500" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'nursemed-insights'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
