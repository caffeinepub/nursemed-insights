import { useGetAffiliateResources } from '../hooks/useQueries';
import { Loader2, ExternalLink } from 'lucide-react';
import Seo from '../components/seo/Seo';

export default function AffiliateResourcesPage() {
  const { data: resources = [], isLoading } = useGetAffiliateResources();

  return (
    <>
      <Seo
        title="Affiliate Resources - NurseMed Insights"
        description="Recommended medical and nursing resources, tools, and products."
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4">Affiliate Resources</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Recommended medical and nursing resources, tools, and products that we trust and use.
        </p>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : resources.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">No resources available yet.</p>
        ) : (
          <div className="space-y-6">
            {resources.map((resource) => (
              <div key={resource.id.toString()} className="p-6 bg-card border rounded-lg">
                <h3 className="text-xl font-semibold mb-2">{resource.title}</h3>
                <p className="text-muted-foreground mb-4">{resource.description}</p>
                {resource.disclosure && (
                  <p className="text-sm text-muted-foreground italic mb-4">{resource.disclosure}</p>
                )}
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:underline"
                >
                  Visit Resource
                  <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        )}

        {/* General Disclosure */}
        <div className="mt-12 p-6 bg-muted/50 border-l-4 border-primary rounded">
          <h3 className="font-semibold mb-2">Affiliate Disclosure</h3>
          <p className="text-sm text-muted-foreground">
            Some links on this page are affiliate links. This means we may earn a commission if you
            make a purchase through these links, at no additional cost to you. We only recommend
            products and services we genuinely believe in and that align with our mission to provide
            quality medical and nursing information.
          </p>
        </div>
      </div>
    </>
  );
}
