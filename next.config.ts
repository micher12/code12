import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projetos", destination: "/sobre#projetos", permanent: true },
      { source: "/contato", destination: "/sobre#contato", permanent: true },
    ];
  },
};

export default nextConfig;
