import { Link } from '@tanstack/react-router';
import { useGetAllArticles, usePublishArticle, useUnpublishArticle, useDeleteArticle } from '../../hooks/useQueries';
import { Loader2, Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export default function AdminArticlesPage() {
  const { data: articles = [], isLoading } = useGetAllArticles();
  const publishArticle = usePublishArticle();
  const unpublishArticle = useUnpublishArticle();
  const deleteArticle = useDeleteArticle();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePublishToggle = async (id: bigint, published: boolean) => {
    try {
      if (published) {
        await unpublishArticle.mutateAsync(id);
        toast.success('Article unpublished');
      } else {
        await publishArticle.mutateAsync(id);
        toast.success('Article published');
      }
    } catch (error) {
      toast.error('Failed to update article');
    }
  };

  const handleDelete = async (id: bigint, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      await deleteArticle.mutateAsync(id);
      toast.success('Article deleted');
    } catch (error) {
      toast.error('Failed to delete article');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Articles</h1>
        <Link
          to="/admin/articles/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
        >
          <Plus size={18} />
          New Article
        </Link>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 size={48} className="animate-spin text-primary" />
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          {searchTerm ? 'No articles found' : 'No articles yet. Create your first one!'}
        </div>
      ) : (
        <div className="bg-card border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-4 font-semibold">Title</th>
                <th className="text-left p-4 font-semibold">Category</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-right p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.map((article) => (
                <tr key={article.id.toString()} className="border-t">
                  <td className="p-4">
                    <div>
                      <p className="font-medium">{article.title}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{article.excerpt}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm px-2 py-1 bg-muted rounded">{article.category.name}</span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`text-sm px-2 py-1 rounded ${
                        article.published
                          ? 'bg-accent/20 text-accent'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {article.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handlePublishToggle(article.id, article.published)}
                        className="p-2 hover:bg-muted rounded"
                        title={article.published ? 'Unpublish' : 'Publish'}
                      >
                        {article.published ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <Link
                        to="/admin/articles/edit/$id"
                        params={{ id: article.id.toString() }}
                        className="p-2 hover:bg-muted rounded"
                        title="Edit"
                      >
                        <Edit size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(article.id, article.title)}
                        className="p-2 hover:bg-destructive/10 text-destructive rounded"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
