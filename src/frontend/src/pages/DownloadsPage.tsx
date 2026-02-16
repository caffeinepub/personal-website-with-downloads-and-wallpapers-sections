import { useDownloads } from '../hooks/useDownloads';
import { DownloadsList } from '../components/downloads/DownloadsList';
import { EmptyState } from '../components/states/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Download } from 'lucide-react';

export function DownloadsPage() {
  const { data: downloads, isLoading, error } = useDownloads();

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">Downloads</h1>
          <p className="text-lg text-muted-foreground">
            Browse and download resources, tools, and files from my collection.
          </p>
        </div>

        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to load downloads. Please try again later.
            </AlertDescription>
          </Alert>
        )}

        {!isLoading && !error && downloads && downloads.length === 0 && (
          <EmptyState
            icon={Download}
            title="No downloads available"
            description="There are no downloads available at the moment. Check back later for new resources."
          />
        )}

        {!isLoading && !error && downloads && downloads.length > 0 && (
          <DownloadsList downloads={downloads} />
        )}
      </div>
    </div>
  );
}

