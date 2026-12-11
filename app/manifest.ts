import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HOWL — Headphones, earbuds and speakers",
    short_name: "HOWL",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2733FF",
    icons: [
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
