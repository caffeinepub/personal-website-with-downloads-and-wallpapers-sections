import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Download } from '../../backend';

interface DownloadsListProps {
  downloads: Download[];
}

export function DownloadsList({ downloads }: DownloadsListProps) {
  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp));
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {downloads.map((download) => (
        <Card key={download.id.toString()} className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-xl">{download.title}</CardTitle>
              <Badge variant="secondary" className="shrink-0">
                #{download.id.toString()}
              </Badge>
            </div>
            <CardDescription className="text-sm text-muted-foreground">
              Added {formatDate(download.createdAt)}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-between space-y-4">
            <p className="text-sm text-muted-foreground">{download.description}</p>
            <Button
              asChild
              className="w-full gap-2"
            >
              <a
                href={download.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4" />
                Open Download
              </a>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

