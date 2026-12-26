import type { NextConfig } from "next";
import { packs } from "./lib/packs";

const nextConfig: NextConfig = {
  // Case studies have no index page: visitors land on the first one, and the
  // list beside it leads to the rest. Temporary, because the order can change.
  async redirects() {
    return [
      {
        source: "/case-studies",
        destination: `/case-studies/${packs[0].slug}`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
