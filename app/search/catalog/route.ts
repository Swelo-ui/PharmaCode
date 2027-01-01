import { index } from '../catalog-data';

export const dynamic = 'force-static';

export function GET() {
    return Response.json(index, { headers: { 'X-Robots-Tag': 'noindex' } });
}
