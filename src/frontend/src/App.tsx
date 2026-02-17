import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';
import AffiliateResourcesPage from './pages/AffiliateResourcesPage';
import SponsorshipAdvertisePage from './pages/SponsorshipAdvertisePage';
import DonationsSupportPage from './pages/DonationsSupportPage';
import StaticPage from './pages/StaticPage';
import ContactPage from './pages/ContactPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminArticlesPage from './pages/admin/AdminArticlesPage';
import AdminArticleEditorPage from './pages/admin/AdminArticleEditorPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminAffiliateResourcesPage from './pages/admin/AdminAffiliateResourcesPage';
import AdminContactSubmissionsPage from './pages/admin/AdminContactSubmissionsPage';
import SiteLayout from './components/layout/SiteLayout';
import AdminLayout from './pages/admin/AdminLayout';
import AdminRouteGuard from './components/auth/AdminRouteGuard';
import { Toaster } from './components/ui/sonner';

const rootRoute = createRootRoute({
  component: () => <SiteLayout />,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/category/$slug',
  component: CategoryPage,
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/article/$slug',
  component: ArticlePage,
});

const affiliateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/affiliate-resources',
  component: AffiliateResourcesPage,
});

const sponsorshipRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sponsorship',
  component: SponsorshipAdvertisePage,
});

const donationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/donations',
  component: DonationsSupportPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: () => <StaticPage pageKey="about" />,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactPage,
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/privacy',
  component: () => <StaticPage pageKey="privacy" />,
});

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms',
  component: () => <StaticPage pageKey="terms" />,
});

const disclaimerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/medical-disclaimer',
  component: () => <StaticPage pageKey="disclaimer" />,
});

const adminRootRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <AdminRouteGuard>
      <AdminLayout />
    </AdminRouteGuard>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/',
  component: AdminDashboardPage,
});

const adminArticlesRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/articles',
  component: AdminArticlesPage,
});

const adminArticleNewRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/articles/new',
  component: () => <AdminArticleEditorPage />,
});

const adminArticleEditRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/articles/edit/$id',
  component: () => <AdminArticleEditorPage />,
});

const adminCategoriesRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/categories',
  component: AdminCategoriesPage,
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/settings',
  component: AdminSettingsPage,
});

const adminAffiliateRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/affiliate-resources',
  component: AdminAffiliateResourcesPage,
});

const adminContactSubmissionsRoute = createRoute({
  getParentRoute: () => adminRootRoute,
  path: '/contact-submissions',
  component: AdminContactSubmissionsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  categoryRoute,
  articleRoute,
  affiliateRoute,
  sponsorshipRoute,
  donationsRoute,
  aboutRoute,
  contactRoute,
  privacyRoute,
  termsRoute,
  disclaimerRoute,
  adminRootRoute.addChildren([
    adminDashboardRoute,
    adminArticlesRoute,
    adminArticleNewRoute,
    adminArticleEditRoute,
    adminCategoriesRoute,
    adminSettingsRoute,
    adminAffiliateRoute,
    adminContactSubmissionsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
