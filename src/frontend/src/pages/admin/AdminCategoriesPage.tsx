import { useState } from 'react';
import { useGetCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '../../hooks/useQueries';
import { Loader2, Plus, Edit, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminCategoriesPage() {
  const { data: categories = [], isLoading } = useGetCategories();
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();

  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [formData, setFormData] = useState({ name: '', slug: '' });
  const [showNewForm, setShowNewForm] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCategory.mutateAsync(formData);
      toast.success('Category created');
      setFormData({ name: '', slug: '' });
      setShowNewForm(false);
    } catch (error) {
      toast.error('Failed to create category');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;

    try {
      await updateCategory.mutateAsync({ id: editingId, ...formData });
      toast.success('Category updated');
      setEditingId(null);
      setFormData({ name: '', slug: '' });
    } catch (error) {
      toast.error('Failed to update category');
    }
  };

  const handleDelete = async (id: bigint, name: string) => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await deleteCategory.mutateAsync(id);
      toast.success('Category deleted');
    } catch (error) {
      toast.error('Failed to delete category');
    }
  };

  const startEdit = (id: bigint, name: string, slug: string) => {
    setEditingId(id);
    setFormData({ name, slug });
    setShowNewForm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Categories</h1>
        <button
          onClick={() => {
            setShowNewForm(!showNewForm);
            setEditingId(null);
            setFormData({ name: '', slug: '' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
        >
          {showNewForm ? <X size={18} /> : <Plus size={18} />}
          {showNewForm ? 'Cancel' : 'New Category'}
        </button>
      </div>

      {/* New Category Form */}
      {showNewForm && (
        <form onSubmit={handleCreate} className="p-6 bg-card border rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-4">New Category</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                placeholder="category-slug"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={createCategory.isPending}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            {createCategory.isPending ? 'Creating...' : 'Create Category'}
          </button>
        </form>
      )}

      {/* Categories List */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 size={48} className="animate-spin text-primary" />
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No categories yet.</div>
      ) : (
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.id.toString()} className="p-6 bg-card border rounded-lg">
              {editingId === category.id ? (
                <form onSubmit={handleUpdate}>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={updateCategory.isPending}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
                    >
                      {updateCategory.isPending ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({ name: '', slug: '' });
                      }}
                      className="px-4 py-2 border rounded-lg font-medium hover:bg-muted"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">/{category.slug}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(category.id, category.name, category.slug)}
                      className="p-2 hover:bg-muted rounded"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id, category.name)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
