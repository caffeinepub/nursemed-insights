import { useParams, Link } from '@tanstack/react-router';
import { useGetArticleBySlug } from '../hooks/useQueries';
import { Loader2, ArrowLeft, Calendar, User } from 'lucide-react';
import Seo from '../components/seo/Seo';
import AdSlot from '../components/ads/AdSlot';

export default function ArticlePage() {
  const { slug } = useParams({ from: '/article/$slug' });
  const { data: article, isLoading } = useGetArticleBySlug(slug);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 flex justify-center">
        <Loader2 size={48} className="animate-spin text-primary" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
        <Link to="/" className="text-primary hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(Number(article.createdAt) / 1000000).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <Seo
        title={`${article.title} - NurseMed Insights`}
        description={article.excerpt}
      />

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link
            to="/category/$slug"
            params={{ slug: article.category.slug }}
            className="hover:text-primary"
          >
            {article.category.name}
          </Link>
          <span>/</span>
          <span className="text-foreground">{article.title}</span>
        </div>

        {/* Cover Image */}
        {article.coverImage && (
          <img
            src={article.coverImage.getDirectURL()}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg mb-8"
          />
        )}

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Link
              to="/category/$slug"
              params={{ slug: article.category.slug }}
              className="text-sm font-medium px-3 py-1 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
            >
              {article.category.name}
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{article.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{article.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{article.authorName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{formattedDate}</span>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none mb-8">
          {article.body.map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return (
                <h2 key={index} className="text-3xl font-bold mt-8 mb-4">
                  {paragraph.substring(2)}
                </h2>
              );
            } else if (paragraph.startsWith('## ')) {
              return (
                <h3 key={index} className="text-2xl font-semibold mt-6 mb-3">
                  {paragraph.substring(3)}
                </h3>
              );
            } else {
              return (
                <p key={index} className="mb-4 leading-relaxed">
                  {paragraph}
                </p>
              );
            }
          })}
        </div>

        {/* In-Article Ad */}
        <div className="my-8">
          <AdSlot placement="sidebar" />
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="mt-8 pt-8 border-t">
            <h3 className="text-sm font-semibold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm px-3 py-1 bg-muted rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Medical Disclaimer */}
        <div className="mt-8 p-6 bg-muted/50 border-l-4 border-primary rounded">
          <p className="text-sm text-muted-foreground">
            <strong>Medical Disclaimer:</strong> This article is for informational purposes only and
            should not be considered medical advice. Always consult with a qualified healthcare
            professional for medical concerns.{' '}
            <Link to="/medical-disclaimer" className="text-primary hover:underline">
              Read our full disclaimer
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}
