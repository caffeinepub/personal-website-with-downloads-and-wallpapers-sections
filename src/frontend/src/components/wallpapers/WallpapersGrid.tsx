import { Card } from '@/components/ui/card';
import type { Wallpaper } from '../../backend';

interface WallpapersGridProps {
  wallpapers: Wallpaper[];
  onSelectWallpaper: (wallpaper: Wallpaper) => void;
}

export function WallpapersGrid({ wallpapers, onSelectWallpaper }: WallpapersGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {wallpapers.map((wallpaper) => (
        <Card
          key={wallpaper.id.toString()}
          className="group cursor-pointer overflow-hidden transition-all hover:shadow-soft"
          onClick={() => onSelectWallpaper(wallpaper)}
        >
          <div className="relative aspect-video overflow-hidden bg-muted">
            <img
              src={wallpaper.url}
              alt={wallpaper.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <h3 className="font-semibold">{wallpaper.title}</h3>
              <p className="text-sm text-white/90">{wallpaper.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

