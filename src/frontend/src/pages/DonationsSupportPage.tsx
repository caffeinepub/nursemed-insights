import { useGetSiteSettings } from '../hooks/useQueries';
import { Loader2, Heart } from 'lucide-react';
import Seo from '../components/seo/Seo';

export default function DonationsSupportPage() {
  const { data: settings, isLoading } = useGetSiteSettings();

  return (
    <>
      <Seo
        title="Support Us - NurseMed Insights"
        description="Support NurseMed Insights and help us continue providing quality medical and nursing content."
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <Heart size={48} className="text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-4">Support Our Mission</h1>
          <p className="text-lg text-muted-foreground">
            Help us continue providing quality medical and nursing content to healthcare professionals worldwide.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : (
          <div className="prose prose-lg max-w-none">
            <div className="p-6 bg-card border rounded-lg">
              <p className="whitespace-pre-wrap">{settings?.donationsPageContent}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
