import { Download } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { Wallpaper } from '../../backend';

interface WallpaperDetailDialogProps {
  wallpaper: Wallpaper;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WallpaperDetailDialog({
  wallpaper,
  open,
  onOpenChange,
}: WallpaperDetailDialogProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = wallpaper.url;
    link.download = `${wallpaper.title.toLowerCase().replace(/\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp));
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{wallpaper.title}</DialogTitle>
          <DialogDescription>{wallpaper.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
            <img
              src={wallpaper.url}
              alt={wallpaper.title}
              className="h-full w-full object-contain"
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Added on {formatDate(wallpaper.createdAt)}
            </div>
            <Button onClick={handleDownload} className="gap-2">
              <Download className="h-4 w-4" />
              Download Wallpaper
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

