import { useState } from 'react';
import { useCreateCategory, useCreateArticle, usePublishArticle, useInitialize } from '../../hooks/useQueries';
import { Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { starterContent } from '../../content/starterContent';

export default function SeedStarterContentButton() {
  const [seeding, setSeeding] = useState(false);
  const createCategory = useCreateCategory();
  const createArticle = useCreateArticle();
  const publishArticle = usePublishArticle();
  const initialize = useInitialize();

  const handleSeed = async () => {
    if (!confirm('This will create sample categories and articles. Continue?')) return;

    setSeeding(true);

    try {
      // Initialize default categories
      await initialize.mutateAsync();
      toast.success('Categories initialized');

      // Wait a bit for categories to be available
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Create articles from starter content
      for (const article of starterContent.articles) {
        try {
          const created = await createArticle.mutateAsync({
            title: article.title,
            slug: article.slug,
            coverImage: null,
            excerpt: article.excerpt,
            body: article.body,
            tags: article.tags,
            authorName: article.authorName,
            categoryId: BigInt(article.categoryId),
          });

          // Publish the article
          await publishArticle.mutateAsync(created.id);
        } catch (error) {
          console.error('Failed to create article:', article.title, error);
        }
      }

      toast.success('Starter content seeded successfully!');
    } catch (error) {
      console.error('Seeding error:', error);
      toast.error('Failed to seed content. Some items may have been created.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <button
      onClick={handleSeed}
      disabled={seeding}
      className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
    >
      {seeding ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          Seeding content...
        </>
      ) : (
        <>
          <Sparkles size={18} />
          Seed Starter Content
        </>
      )}
    </button>
  );
}
