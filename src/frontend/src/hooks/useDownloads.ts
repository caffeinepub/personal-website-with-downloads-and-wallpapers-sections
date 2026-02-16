import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Download } from '../backend';

export function useDownloads() {
  const { actor, isFetching } = useActor();

  return useQuery<Download[]>({
    queryKey: ['downloads'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDownloads();
    },
    enabled: !!actor && !isFetching,
  });
}

