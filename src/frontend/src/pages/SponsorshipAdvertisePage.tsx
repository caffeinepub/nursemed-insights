import { useGetSiteSettings } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';
import Seo from '../components/seo/Seo';

export default function SponsorshipAdvertisePage() {
  const { data: settings, isLoading } = useGetSiteSettings();

  return (
    <>
      <Seo
        title="Sponsorship & Advertising - NurseMed Insights"
        description="Partner with NurseMed Insights to reach healthcare professionals and medical enthusiasts."
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-4">Sponsorship & Advertising</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Partner with us to reach a dedicated audience of healthcare professionals and medical enthusiasts.
        </p>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : (
          <div className="prose prose-lg max-w-none">
            <div className="p-6 bg-card border rounded-lg mb-8">
              <p className="whitespace-pre-wrap">{settings?.sponsorshipPageContent}</p>
            </div>

            <div className="p-6 bg-primary/10 border border-primary/20 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">Get in Touch</h3>
              <p className="text-muted-foreground mb-4">
                Interested in sponsorship opportunities? We'd love to hear from you.
              </p>
              <a
                href="/contact"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
