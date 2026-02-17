import { useState } from 'react';
import { useGetAffiliateResources, useCreateAffiliateResource, useUpdateAffiliateResource, useDeleteAffiliateResource } from '../../hooks/useQueries';
import { Loader2, Plus, Edit, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminAffiliateResourcesPage() {
  const { data: resources = [], isLoading } = useGetAffiliateResources();
  const createResource = useCreateAffiliateResource();
  const updateResource = useUpdateAffiliateResource();
  const deleteResource = useDeleteAffiliateResource();

  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [formData, setFormData] = useState({ title: '', url: '', description: '', disclosure: '' });
  const [showNewForm, setShowNewForm] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createResource.mutateAsync(formData);
      toast.success('Resource created');
      setFormData({ title: '', url: '', description: '', disclosure: '' });
      setShowNewForm(false);
    } catch (error) {
      toast.error('Failed to create resource');
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;

    try {
      await updateResource.mutateAsync({ id: editingId, ...formData });
      toast.success('Resource updated');
      setEditingId(null);
      setFormData({ title: '', url: '', description: '', disclosure: '' });
    } catch (error) {
      toast.error('Failed to update resource');
    }
  };

  const handleDelete = async (id: bigint, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      await deleteResource.mutateAsync(id);
      toast.success('Resource deleted');
    } catch (error) {
      toast.error('Failed to delete resource');
    }
  };

  const startEdit = (resource: any) => {
    setEditingId(resource.id);
    setFormData({
      title: resource.title,
      url: resource.url,
      description: resource.description,
      disclosure: resource.disclosure,
    });
    setShowNewForm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Affiliate Resources</h1>
        <button
          onClick={() => {
            setShowNewForm(!showNewForm);
            setEditingId(null);
            setFormData({ title: '', url: '', description: '', disclosure: '' });
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90"
        >
          {showNewForm ? <X size={18} /> : <Plus size={18} />}
          {showNewForm ? 'Cancel' : 'New Resource'}
        </button>
      </div>

      {/* New Resource Form */}
      {showNewForm && (
        <form onSubmit={handleCreate} className="p-6 bg-card border rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-4">New Resource</h2>
          <div className="space-y-4 mb-4">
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
              <label className="block text-sm font-medium mb-2">URL</label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Disclosure</label>
              <textarea
                value={formData.disclosure}
                onChange={(e) => setFormData({ ...formData, disclosure: e.target.value })}
                rows={2}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={createResource.isPending}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            {createResource.isPending ? 'Creating...' : 'Create Resource'}
          </button>
        </form>
      )}

      {/* Resources List */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 size={48} className="animate-spin text-primary" />
        </div>
      ) : resources.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">No resources yet.</div>
      ) : (
        <div className="space-y-4">
          {resources.map((resource) => (
            <div key={resource.id.toString()} className="p-6 bg-card border rounded-lg">
              {editingId === resource.id ? (
                <form onSubmit={handleUpdate}>
                  <div className="space-y-4 mb-4">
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
                      <label className="block text-sm font-medium mb-2">URL</label>
                      <input
                        type="url"
                        value={formData.url}
                        onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Disclosure</label>
                      <textarea
                        value={formData.disclosure}
                        onChange={(e) => setFormData({ ...formData, disclosure: e.target.value })}
                        rows={2}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={updateResource.isPending}
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
                    >
                      {updateResource.isPending ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({ title: '', url: '', description: '', disclosure: '' });
                      }}
                      className="px-4 py-2 border rounded-lg font-medium hover:bg-muted"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{resource.description}</p>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      {resource.url}
                    </a>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(resource)}
                      className="p-2 hover:bg-muted rounded"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(resource.id, resource.title)}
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
