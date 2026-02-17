import { useParams, Link } from '@tanstack/react-router';
import { useGetPublishedArticles, useGetCategories } from '../hooks/useQueries';
import { Loader2, ArrowLeft } from 'lucide-react';
import Seo from '../components/seo/Seo';

export default function CategoryPage() {
  const { slug } = useParams({ from: '/category/$slug' });
  const { data: articles = [], isLoading: articlesLoading } = useGetPublishedArticles();
  const { data: categories = [] } = useGetCategories();

  const category = categories.find((cat) => cat.slug === slug);
  const categoryArticles = articles.filter((article) => article.category.slug === slug);

  const categoryIcons: Record<string, string> = {
    nursing: '/assets/generated/icon-nursing.dim_256x256.png',
    'medical-facts': '/assets/generated/icon-medical-facts.dim_256x256.png',
    'medical-experience': '/assets/generated/icon-medical-experience.dim_256x256.png',
    'medical-business': '/assets/generated/icon-medical-business.dim_256x256.png',
  };

  if (!category && !articlesLoading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
        <Link to="/" className="text-primary hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      {category && (
        <Seo
          title={`${category.name} - NurseMed Insights`}
          description={`Browse articles about ${category.name.toLowerCase()} on NurseMed Insights.`}
        />
      )}

      <div className="container mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>

        {/* Category Header */}
        {category && (
          <div className="flex items-center gap-6 mb-12">
            <img
              src={categoryIcons[category.slug] || categoryIcons.nursing}
              alt={category.name}
              className="w-20 h-20"
            />
            <div>
              <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
              <p className="text-muted-foreground">
                {categoryArticles.length} {categoryArticles.length === 1 ? 'article' : 'articles'}
              </p>
            </div>
          </div>
        )}

        {/* Articles List */}
        {articlesLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : categoryArticles.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No articles in this category yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((article) => (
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
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{article.excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-muted rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
