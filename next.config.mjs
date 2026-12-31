export default {
  devIndicators: false,
  experimental: { cpus: 2 },
  async rewrites() {
    return [
      {
        source: "/learn/data/map-base.json",
        destination: "/books/learn/data/map-base.json",
      },
    ];
  },
  async redirects() {
    return [
      { source: "/talent.html", destination: "/talent", permanent: false },
      { source: "/index.html", destination: "/", permanent: false },
      {
        source: "/science.html",
        destination: "/books/science.html",
        permanent: false,
      },
      ...["math", "english", "art", "social", "early"].map((s) => ({
        source: "/" + s + "/index.html",
        destination: "/books/" + s + "/index.html",
        permanent: false,
      })),
    ];
  },
};
