/** @type {import('next').NextConfig} */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH !== undefined
    ? process.env.NEXT_PUBLIC_BASE_PATH
    : "/us/california-wealth-tax";

const PUBLIC_URL = "https://www.policyengine.org/us/california-wealth-tax";
const directVisit = [
  {
    type: "header",
    key: "x-forwarded-host",
    value: "california-wealth-tax\\.vercel\\.app",
  },
];

const nextConfig = {
  ...(basePath ? { basePath } : {}),
  async redirects() {
    return [
      {
        source: "/embed",
        destination: "/",
        permanent: true,
      },
      {
        source: "/embed/:path*",
        destination: "/:path*",
        permanent: true,
      },
      // The host root is outside the base path.
      {
        source: "/",
        basePath: false,
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      // Send the bare base path to the canonical URL without a trailing slash.
      {
        source: "/",
        has: directVisit,
        destination: PUBLIC_URL,
        permanent: true,
      },
      {
        source: "/:path*",
        has: directVisit,
        destination: `${PUBLIC_URL}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
