import { useState } from 'react';
import { useWallpapers } from '../hooks/useWallpapers';
import { WallpapersGrid } from '../components/wallpapers/WallpapersGrid';
import { WallpaperDetailDialog } from '../components/wallpapers/WallpaperDetailDialog';
import { EmptyState } from '../components/states/EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Image } from 'lucide-react';
import type { Wallpaper } from '../backend';

// Fallback wallpapers using generated assets
const FALLBACK_WALLPAPERS: Wallpaper[] = [
  {
    id: BigInt(101),
    title: 'Abstract Waves',
    description: 'Modern abstract wallpaper with flowing waves',
    url: '/assets/generated/wallpaper-01.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(102),
    title: 'Geometric Patterns',
    description: 'Clean geometric design for your desktop',
    url: '/assets/generated/wallpaper-02.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(103),
    title: 'Gradient Dreams',
    description: 'Smooth gradient transitions in warm tones',
    url: '/assets/generated/wallpaper-03.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(104),
    title: 'Minimalist Lines',
    description: 'Simple and elegant line art wallpaper',
    url: '/assets/generated/wallpaper-04.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(105),
    title: 'Color Burst',
    description: 'Vibrant colors for an energetic workspace',
    url: '/assets/generated/wallpaper-05.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
  {
    id: BigInt(106),
    title: 'Dark Elegance',
    description: 'Sophisticated dark theme wallpaper',
    url: '/assets/generated/wallpaper-06.dim_1920x1080.png',
    createdAt: BigInt(Date.now()),
  },
];

export function WallpapersPage() {
  const { data: backendWallpapers, isLoading, error } = useWallpapers();
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);

  // Use backend wallpapers if available, otherwise use fallback
  const wallpapers = backendWallpapers && backendWallpapers.length > 0 
    ? backendWallpapers 
    : FALLBACK_WALLPAPERS;

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">Wallpapers</h1>
          <p className="text-lg text-muted-foreground">
            High-resolution wallpapers for your desktop and mobile devices.
          </p>
        </div>

        {isLoading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="aspect-video w-full" />
            ))}
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to load wallpapers. Showing sample wallpapers instead.
            </AlertDescription>
          </Alert>
        )}

        {!isLoading && wallpapers.length === 0 && (
          <EmptyState
            icon={Image}
            title="No wallpapers available"
            description="There are no wallpapers available at the moment. Check back later for new additions."
          />
        )}

        {!isLoading && wallpapers.length > 0 && (
          <WallpapersGrid
            wallpapers={wallpapers}
            onSelectWallpaper={setSelectedWallpaper}
          />
        )}

        {selectedWallpaper && (
          <WallpaperDetailDialog
            wallpaper={selectedWallpaper}
            open={!!selectedWallpaper}
            onOpenChange={(open) => !open && setSelectedWallpaper(null)}
          />
        )}
      </div>
    </div>
  );
}

