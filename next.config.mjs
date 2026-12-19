/** @type {import('next').NextConfig} */

// Cache policy for files served straight from /public.
// - /projects/images files carry a content hash in their name, so they never change under the same URL.
// - /images and /projects/thumbnails keep their names when replaced, so they get a shorter cache.
const immutable = "public, max-age=31536000, immutable"
const daily = "public, max-age=86400, stale-while-revalidate=604800"

const nextConfig = {
  images: {
    // 75 is the default; 90 keeps text in screenshots crisp.
    qualities: [75, 90],
  },
  async headers() {
    return [
      { source: "/projects/images/:path*", headers: [{ key: "Cache-Control", value: immutable }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: daily }] },
      { source: "/projects/thumbnails/:path*", headers: [{ key: "Cache-Control", value: daily }] },
    ]
  },
}

export default nextConfig
