import { useGetSiteSettings } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';
import Seo from '../components/seo/Seo';

interface StaticPageProps {
  pageKey: 'about' | 'privacy' | 'terms' | 'disclaimer';
}

export default function StaticPage({ pageKey }: StaticPageProps) {
  const { data: settings, isLoading } = useGetSiteSettings();

  const pageConfig = {
    about: {
      title: 'About Us',
      content: settings?.aboutPageContent,
      description: 'Learn more about NurseMed Insights and our mission.',
    },
    privacy: {
      title: 'Privacy Policy',
      content: settings?.privacyPolicyContent,
      description: 'Our privacy policy and how we handle your data.',
    },
    terms: {
      title: 'Terms of Use',
      content: settings?.termsOfUseContent,
      description: 'Terms and conditions for using NurseMed Insights.',
    },
    disclaimer: {
      title: 'Medical Disclaimer',
      content: settings?.medicalDisclaimerContent,
      description: 'Important medical disclaimer and limitations.',
    },
  };

  const config = pageConfig[pageKey];

  return (
    <>
      <Seo title={`${config.title} - NurseMed Insights`} description={config.description} />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">{config.title}</h1>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={48} className="animate-spin text-primary" />
          </div>
        ) : (
          <div className="prose prose-lg max-w-none">
            <div className="p-6 bg-card border rounded-lg">
              <p className="whitespace-pre-wrap">{config.content}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
