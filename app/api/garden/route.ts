import { NextRequest, NextResponse } from 'next/server';
import { GetGardenUseCase } from '@/src/application/garden/get-garden.usecase';
import { GardenRepositoryError } from '@/src/application/garden/ports';
import { GitHubGardenRepository } from '@/src/infrastructure/github/github.repository';

const getGardenUseCase = new GetGardenUseCase(new GitHubGardenRepository());

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawUsername = searchParams.get('username') || '';
  const rawYear = searchParams.get('year');

  try {
    const payload = await getGardenUseCase.execute(rawUsername, rawYear);
    return NextResponse.json(payload);
  } catch (err) {
    if (err instanceof GardenRepositoryError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.statusCode }
      );
    }
    const message =
      err instanceof Error ? err.message : 'Failed to load GitHub garden data.';
    const status = message.includes('not found') ? 404 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
