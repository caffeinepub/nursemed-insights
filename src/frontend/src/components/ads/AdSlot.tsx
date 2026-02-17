import { useGetSiteSettings } from '../../hooks/useQueries';

interface AdSlotProps {
  placement: 'header' | 'sidebar' | 'footer';
}

export default function AdSlot({ placement }: AdSlotProps) {
  const { data: settings } = useGetSiteSettings();

  const isConfigured = settings?.adsensePublisherId;

  if (!isConfigured) {
    return null;
  }

  return (
    <div className="w-full flex justify-center py-4 bg-muted/20">
      <div className="text-center text-sm text-muted-foreground">
        <div className="px-4 py-8 border border-dashed rounded">
          Ad Placement: {placement}
        </div>
      </div>
    </div>
  );
}
