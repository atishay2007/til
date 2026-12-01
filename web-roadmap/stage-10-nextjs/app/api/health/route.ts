export async function GET() {
  return Response.json({
    ok: true,
    service: "vit-survival-hub",
    timestamp: new Date().toISOString(),
  });
}
