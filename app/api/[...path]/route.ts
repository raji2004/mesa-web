import { forward } from '@/lib/server/backend';
import type { NextRequest } from 'next/server';

async function handler(request: NextRequest, { params }: RouteContext<'/api/[...path]'>) {
  return forward(request, (await params).path);
}

export { handler as DELETE, handler as GET, handler as PATCH, handler as POST, handler as PUT };
