import { useState, useEffect } from 'react';
import { useGetSiteSettings, useUpdateSiteSettings } from '../../hooks/useQueries';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const { data: settings, isLoading } = useGetSiteSettings();
  const updateSettings = useUpdateSiteSettings();

  const [formData, setFormData] = useState({
    siteTitle: '',
    adsensePublisherId: '',
    sponsorshipPageContent: '',
    donationsPageContent: '',
    aboutPageContent: '',
    contactPageContent: '',
    privacyPolicyContent: '',
    termsOfUseContent: '',
    medicalDisclaimerContent: '',
  });

  useEffect(() => {
    if (settings) {
      setFormData({
        siteTitle: settings.siteTitle,
        adsensePublisherId: settings.adsensePublisherId || '',
        sponsorshipPageContent: settings.sponsorshipPageContent,
        donationsPageContent: settings.donationsPageContent,
        aboutPageContent: settings.aboutPageContent,
        contactPageContent: settings.contactPageContent,
        privacyPolicyContent: settings.privacyPolicyContent,
        termsOfUseContent: settings.termsOfUseContent,
        medicalDisclaimerContent: settings.medicalDisclaimerContent,
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await updateSettings.mutateAsync({
        ...formData,
        adsensePublisherId: formData.adsensePublisherId || undefined,
        adPlacements: { header: undefined, sidebar: undefined, footer: undefined },
      });
      toast.success('Settings updated');
    } catch (error) {
      toast.error('Failed to update settings');
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 size={48} className="animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Site Settings</h1>

      <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
        {/* General */}
        <section>
          <h2 className="text-xl font-semibold mb-4">General</h2>
          <div>
            <label className="block text-sm font-medium mb-2">Site Title</label>
            <input
              type="text"
              value={formData.siteTitle}
              onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
        </section>

        {/* AdSense */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Google AdSense</h2>
          <div>
            <label className="block text-sm font-medium mb-2">Publisher ID</label>
            <input
              type="text"
              value={formData.adsensePublisherId}
              onChange={(e) => setFormData({ ...formData, adsensePublisherId: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="ca-pub-XXXXXXXXXXXXXXXX"
            />
            <p className="text-sm text-muted-foreground mt-2">
              Enter your AdSense publisher ID to enable ads on your site.
            </p>
          </div>
        </section>

        {/* Page Content */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Page Content</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">About Page</label>
              <textarea
                value={formData.aboutPageContent}
                onChange={(e) => setFormData({ ...formData, aboutPageContent: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Contact Page</label>
              <textarea
                value={formData.contactPageContent}
                onChange={(e) => setFormData({ ...formData, contactPageContent: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Sponsorship Page</label>
              <textarea
                value={formData.sponsorshipPageContent}
                onChange={(e) => setFormData({ ...formData, sponsorshipPageContent: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Donations Page</label>
              <textarea
                value={formData.donationsPageContent}
                onChange={(e) => setFormData({ ...formData, donationsPageContent: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Privacy Policy</label>
              <textarea
                value={formData.privacyPolicyContent}
                onChange={(e) => setFormData({ ...formData, privacyPolicyContent: e.target.value })}
                rows={6}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Terms of Use</label>
              <textarea
                value={formData.termsOfUseContent}
                onChange={(e) => setFormData({ ...formData, termsOfUseContent: e.target.value })}
                rows={6}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Medical Disclaimer</label>
              <textarea
                value={formData.medicalDisclaimerContent}
                onChange={(e) => setFormData({ ...formData, medicalDisclaimerContent: e.target.value })}
                rows={6}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
          </div>
        </section>

        <button
          type="submit"
          disabled={updateSettings.isPending}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50"
        >
          <Save size={18} />
          {updateSettings.isPending ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
