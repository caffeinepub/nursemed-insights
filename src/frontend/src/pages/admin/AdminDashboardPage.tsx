import { Link } from '@tanstack/react-router';
import { useGetAllArticles, useGetCategories, useGetCallerUserProfile } from '../../hooks/useQueries';
import { FileText, FolderOpen, User } from 'lucide-react';
import SeedStarterContentButton from '../../components/admin/SeedStarterContentButton';

export default function AdminDashboardPage() {
  const { data: articles = [] } = useGetAllArticles();
  const { data: categories = [] } = useGetCategories();
  const { data: userProfile } = useGetCallerUserProfile();

  const publishedCount = articles.filter((a) => a.published).length;
  const draftCount = articles.filter((a) => !a.published).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        {userProfile && (
          <p className="text-muted-foreground">Welcome back, {userProfile.name}!</p>
        )}
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-card border rounded-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <FileText size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{articles.length}</p>
              <p className="text-sm text-muted-foreground">Total Articles</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-card border rounded-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <FileText size={24} className="text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">{publishedCount}</p>
              <p className="text-sm text-muted-foreground">Published</p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-card border rounded-lg">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-muted rounded-lg">
              <FolderOpen size={24} className="text-muted-foreground" />
            </div>
            <div>
              <p className="text-2xl font-bold">{categories.length}</p>
              <p className="text-sm text-muted-foreground">Categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Seed Content */}
      {articles.length === 0 && (
        <div className="p-6 bg-card border rounded-lg mb-8">
          <h2 className="text-xl font-semibold mb-4">Get Started</h2>
          <p className="text-muted-foreground mb-4">
            Start by seeding your site with sample content to see how everything works.
          </p>
          <SeedStarterContentButton />
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/admin/articles/new"
          className="p-6 bg-card border rounded-lg hover:shadow-lg transition-all group"
        >
          <h3 className="text-lg font-semibold mb-2 group-hover:text-primary">Create New Article</h3>
          <p className="text-sm text-muted-foreground">Write and publish a new article</p>
        </Link>

        <Link
          to="/admin/categories"
          className="p-6 bg-card border rounded-lg hover:shadow-lg transition-all group"
        >
          <h3 className="text-lg font-semibold mb-2 group-hover:text-primary">Manage Categories</h3>
          <p className="text-sm text-muted-foreground">Add or edit content categories</p>
        </Link>
      </div>
    </div>
  );
}
