import { BIOMES } from '@/src/domain/garden/constants';
import type { BiomeId } from '@/src/domain/garden/entities';
import { GitGroveView } from '@/src/presentation/views/GitGroveView';

interface GardenPageProps {
  searchParams: Promise<{ username?: string; biome?: string }>;
}

function resolveBiome(raw?: string): BiomeId {
  if (raw && raw in BIOMES) {
    return raw as BiomeId;
  }
  return 'spring';
}

export default async function GardenPage({ searchParams }: GardenPageProps) {
  const params = await searchParams;
  const initialUsername =
    typeof params.username === 'string' ? params.username.trim() : '';
  const initialBiome = resolveBiome(params.biome);

  return (
    <GitGroveView
      initialUsername={initialUsername}
      initialBiome={initialBiome}
    />
  );
}
