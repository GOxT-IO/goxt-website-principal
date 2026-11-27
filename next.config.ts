import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // La web de GOXT se enfoca en el Venture Lab. Precios, demo y registro viven en la web de cada producto.
    return [
      { source: "/soluciones", destination: "/portafolio", permanent: true },
      { source: "/productos", destination: "/portafolio", permanent: true },
      { source: "/planes", destination: "/portafolio", permanent: true },
      { source: "/empezar", destination: "/portafolio", permanent: true },
      { source: "/demo", destination: "/portafolio", permanent: true },
      { source: "/plataformas", destination: "/portafolio", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
      },
    ],
  },
};

export default nextConfig;
