// Vercel's static builder sends unknown paths to the home page; vercel.json
// rewrites them here instead, so they get the site's 404 page and status.
let page: string | null = null;

export async function GET(req: Request) {
  if (page === null) {
    const res = await fetch(new URL("/404", req.url));
    page = res.ok ? await res.text() : "<!doctype html><title>404: Not Found</title><h1>404: Not Found</h1>";
  }
  return new Response(page, {
    status: 404,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" },
  });
}
