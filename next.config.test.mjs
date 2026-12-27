import { expect, it } from "vitest";
import nextConfig from "./next.config.mjs";

it("redirects direct Vercel visits after legacy redirects", async () => {
  const redirects = await nextConfig.redirects();
  const publicUrl = "https://www.policyengine.org/us/california-wealth-tax";
  const has = [
    {
      type: "header",
      key: "x-forwarded-host",
      value: "california-wealth-tax\\.vercel\\.app",
    },
  ];

  expect(redirects.slice(-3)).toEqual([
    { source: "/", basePath: false, has, destination: publicUrl, permanent: true },
    { source: "/", has, destination: publicUrl, permanent: true },
    { source: "/:path*", has, destination: `${publicUrl}/:path*`, permanent: true },
  ]);
});
