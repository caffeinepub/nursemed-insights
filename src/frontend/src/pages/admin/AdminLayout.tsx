import { Outlet, Link, useNavigate } from '@tanstack/react-router';
import { LayoutDashboard, FileText, FolderOpen, Settings, Link as LinkIcon, Mail, LogOut } from 'lucide-react';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';

export default function AdminLayout() {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/' });
  };

  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/articles', icon: FileText, label: 'Articles' },
    { to: '/admin/categories', icon: FolderOpen, label: 'Categories' },
    { to: '/admin/affiliate-resources', icon: LinkIcon, label: 'Affiliate Resources' },
    { to: '/admin/settings', icon: Settings, label: 'Settings' },
    { to: '/admin/contact-submissions', icon: Mail, label: 'Contact Submissions' },
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-card border-r min-h-screen sticky top-0">
          <div className="p-6">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <img
                src="/assets/generated/logo-nursemed.dim_512x512.png"
                alt="NurseMed"
                className="h-8 w-8"
              />
              <span className="font-semibold">Admin Panel</span>
            </Link>

            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors [&.active]:bg-primary [&.active]:text-primary-foreground"
                >
                  <item.icon size={18} />
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors w-full mt-8 text-destructive"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
