export function handleGeo(request: Request): Response {
  const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? 'XX';
  return Response.json({ country }, { headers: { 'Cache-Control': 'private, no-store' } });
}
