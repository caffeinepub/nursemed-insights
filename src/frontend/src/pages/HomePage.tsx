import { Link } from '@tanstack/react-router';
import { useGetPublishedArticles, useGetCategories } from '../hooks/useQueries';
import { ArrowRight, Loader2 } from 'lucide-react';
import Seo from '../components/seo/Seo';

export default function HomePage() {
  const { data: articles = [], isLoading: articlesLoading } = useGetPublishedArticles();
  const { data: categories = [] } = useGetCategories();

  const categoryIcons: Record<string, string> = {
    nursing: '/assets/generated/icon-nursing.dim_256x256.png',
    'medical-facts': '/assets/generated/icon-medical-facts.dim_256x256.png',
    'medical-experience': '/assets/generated/icon-medical-experience.dim_256x256.png',
    'medical-business': '/assets/generated/icon-medical-business.dim_256x256.png',
  };

  const recentArticles = articles.slice(0, 6);

  return (
    <>
      <Seo
        title="NurseMed Insights - Professional Medical & Nursing Content"
        description="Your trusted source for nursing insights, medical facts, healthcare experiences, and medical business information."
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Professional Medical & Nursing Insights
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Explore evidence-based medical information, nursing best practices, healthcare experiences,
                and medical business insights from trusted professionals.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/category/$slug"
                  params={{ slug: 'nursing' }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Explore Articles
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/assets/generated/hero-medical.dim_1600x600.png"
                alt="Medical professionals"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Explore by Category</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id.toString()}
              to="/category/$slug"
              params={{ slug: category.slug }}
              className="group p-6 bg-card border rounded-lg hover:shadow-lg transition-all hover:border-primary"
            >
              <div className="flex flex-col items-center text-center">
                <img
                  src={categoryIcons[category.slug] || categoryIcons.nursing}
                  alt={category.name}
                  className="w-16 h-16 mb-4 opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Articles Section */}
      <section className="container mx-auto px-4 py-16 bg-muted/20">
        <h2 className="text-3xl font-bold mb-8 text-center">Recent Articles</h2>
        {articlesLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : recentArticles.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No articles published yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentArticles.map((article) => (
              <Link
                key={article.id.toString()}
                to="/article/$slug"
                params={{ slug: article.slug }}
                className="group bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-all"
              >
                {article.coverImage && (
                  <img
                    src={article.coverImage.getDirectURL()}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded">
                      {article.category.name}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
