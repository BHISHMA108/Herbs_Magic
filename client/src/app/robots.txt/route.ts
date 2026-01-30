// app/robots.txt/route.ts

import { NextResponse } from 'next/server';

export async function GET() {
  const robots = `
User-agent: *
Allow: /

# Disallow duplicate or low-value content (optional: adjust these based on your routes)
Disallow: /blogs?page=
Disallow: /search
Disallow: /cart
Disallow: /checkout
Disallow: /cart
Disallow: /checkout
Disallow: /search


# Sitemap for crawling
Sitemap: https://theherbsmagic.com/sitemap.xml
  `.trim();

  return new NextResponse(robots, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
