import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Wallpaper } from '../backend';

export function useWallpapers() {
  const { actor, isFetching } = useActor();

  return useQuery<Wallpaper[]>({
    queryKey: ['wallpapers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWallpapers();
    },
    enabled: !!actor && !isFetching,
  });
}

