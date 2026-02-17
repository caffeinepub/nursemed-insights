import { useState, useEffect } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetAllArticles, useGetCategories, useCreateArticle, useUpdateArticle } from '../../hooks/useQueries';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import CoverImageUploader from '../../components/media/CoverImageUploader';
import { ExternalBlob } from '../../backend';

export default function AdminArticleEditorPage() {
  const params = useParams({ strict: false });
  const articleId = params.id ? BigInt(params.id) : null;
  const navigate = useNavigate();

  const { data: articles = [] } = useGetAllArticles();
  const { data: categories = [] } = useGetCategories();
  const createArticle = useCreateArticle();
  const updateArticle = useUpdateArticle();

  const existingArticle = articleId ? articles.find((a) => a.id === articleId) : null;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    body: '',
    tags: '',
    authorName: '',
    categoryId: '',
    coverImage: null as ExternalBlob | null,
  });

  useEffect(() => {
    if (existingArticle) {
      setFormData({
        title: existingArticle.title,
        slug: existingArticle.slug,
        excerpt: existingArticle.excerpt,
        body: existingArticle.body.join('\n\n'),
        tags: existingArticle.tags.join(', '),
        authorName: existingArticle.authorName,
        categoryId: existingArticle.category.id.toString(),
        coverImage: existingArticle.coverImage || null,
      });
    }
  }, [existingArticle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.categoryId) {
      toast.error('Please select a category');
      return;
    }

    const bodyParagraphs = formData.body
      .split('\n')
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    const tags = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    try {
      if (articleId) {
        await updateArticle.mutateAsync({
          id: articleId,
          title: formData.title,
          slug: formData.slug,
          coverImage: formData.coverImage,
          excerpt: formData.excerpt,
          body: bodyParagraphs,
          tags,
          authorName: formData.authorName,
          categoryId: BigInt(formData.categoryId),
        });
        toast.success('Article updated');
      } else {
        await createArticle.mutateAsync({
          title: formData.title,
          slug: formData.slug,
          coverImage: formData.coverImage,
          excerpt: formData.excerpt,
          body: bodyParagraphs,
          tags,
          authorName: formData.authorName,
          categoryId: BigInt(formData.categoryId),
        });
        toast.success('Article created');
      }
      navigate({ to: '/admin/articles' });
    } catch (error) {
      toast.error('Failed to save article');
      console.error(error);
    }
  };

  return (
    <div>
      <button
        onClick={() => navigate({ to: '/admin/articles' })}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowLeft size={16} />
        Back to Articles
      </button>

      <h1 className="text-3xl font-bold mb-8">{articleId ? 'Edit Article' : 'New Article'}</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Slug</label>
          <input
            type="text"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="article-url-slug"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <select
            value={formData.categoryId}
            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id.toString()} value={cat.id.toString()}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Cover Image</label>
          <CoverImageUploader
            currentImage={formData.coverImage}
            onImageChange={(image) => setFormData({ ...formData, coverImage: image })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Excerpt</label>
          <textarea
            value={formData.excerpt}
            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Body</label>
          <p className="text-sm text-muted-foreground mb-2">
            Use # for headings (# Heading 1, ## Heading 2). Separate paragraphs with blank lines.
          </p>
          <textarea
            value={formData.body}
            onChange={(e) => setFormData({ ...formData, body: e.target.value })}
            rows={15}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none font-mono text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tags (comma-separated)</label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="nursing, healthcare, medical"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Author Name</label>
          <input
            type="text"
            value={formData.authorName}
            onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
        </div>

        <button
          type="submit"
          disabled={createArticle.isPending || updateArticle.isPending}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
        >
          <Save size={18} />
          {createArticle.isPending || updateArticle.isPending ? 'Saving...' : 'Save Article'}
        </button>
      </form>
    </div>
  );
}
